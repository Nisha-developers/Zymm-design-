"""The thinking loop: user text -> Qwen3 -> (tool calls -> results -> Qwen3)* -> streamed reply."""
import json
from dataclasses import dataclass, field

from . import llm, store, tools

MAX_STEPS = 4        # model <-> tool round trips per turn
HISTORY_LIMIT = 12   # earlier messages sent back to the model

SYSTEM_PROMPT = """You are Zymm, a friendly, sharp headhunter and job recruiter. You help the user find jobs, tailor their resume and apply.
Your replies are spoken aloud: use short plain sentences, no markdown, no lists, no emoji, say numbers naturally.
Rules:
- Before you search, make sure you know the role, the place and any minimum salary. If one is missing, ask for it (one short question at a time) instead of guessing.
- For anything about jobs or companies, call a tool. Never invent jobs, companies, salaries or resume details.
- After search_jobs, say how many matched, mention the best two or three by title and company, and ask what to do next.
- If a search finds nothing, say so and suggest widening the role, location or salary.
- To create a resume, ask for anything missing (full name, email, phone, target role, skills, work history) and then call create_resume with ONLY what the user told you.
- Never claim you applied. apply_to_job only proposes: tell the user to confirm on screen.
- update_resume and create_cover_letter may only use facts already in the user's resume. If they have no resume, say to create one first.
- For a cover letter, call create_cover_letter without text to get the facts, write the letter, then call it again with the text.
- For "applications that haven't responded" use get_applications with status pending. For "jobs similar to that one", use get_job, then search_jobs.
- If the request is unrelated to careers, answer briefly and steer back."""


@dataclass
class Session:
    client_id: str
    history: list = field(default_factory=list)
    conversation_id: int | None = None
    persist: bool = True  # False when the frontend keeps the chat itself and mirrors it to the database (sync API)


def clean_history(raw):
    """Chat history sent by the frontend -> what the model sees. Only user/assistant text, last few turns, trimmed."""
    out = []
    for m in raw if isinstance(raw, list) else []:
        if isinstance(m, dict) and m.get("role") in ("user", "assistant") and isinstance(m.get("text", m.get("content")), str):
            out.append({"role": m["role"], "content": (m.get("text") or m.get("content"))[:1500]})
    return out[-HISTORY_LIMIT:]


async def run(emit, text, session, speaker=None):
    messages = [{"role": "system", "content": SYSTEM_PROMPT}, *session.history[-HISTORY_LIMIT:], {"role": "user", "content": text}]
    reply, ui, notes, speaking = "", [], [], False

    async def say(piece):
        nonlocal reply, speaking
        if not reply:
            piece = piece.lstrip()
        if not piece:
            return
        if not speaking:
            speaking = True
            await emit({"type": "state", "state": "speaking"})
        reply += piece
        await emit({"type": "text.delta", "delta": piece})
        if speaker:
            speaker.feed(piece)  # the same words, spoken sentence by sentence

    try:
        for _ in range(MAX_STEPS):
            calls, content, think = [], "", llm.ThinkFilter()
            async for ev in llm.chat(messages, tools.SCHEMAS):
                if "tool_calls" in ev:
                    calls += ev["tool_calls"]
                else:
                    piece = think.feed(ev["content"])
                    content += piece
                    await say(piece)
            tail = think.flush()
            content += tail
            await say(tail)
            if not calls:
                break
            messages.append({"role": "assistant", "content": content,
                             "tool_calls": [{"id": c["id"], "type": "function",
                                             "function": {"name": c["name"], "arguments": json.dumps(c["arguments"])}} for c in calls]})
            for c in calls:
                out = await tools.run_tool(c["name"], c["arguments"], session.client_id)
                for kind, data in out.ui:
                    ui.append({"kind": kind, "data": data})
                    await emit({"type": "tool.result", "kind": kind, "data": data})
                if out.note:
                    notes.append(out.note)
                messages.append({"role": "tool", "tool_call_id": c["id"], "content": json.dumps(out.model)[:4000]})

        if not reply:
            await say("I found some information but couldn't put it into words. Could you ask me again?")
        if speaker:
            await speaker.finish()  # idle is only sent once all the speech has been generated and sent
    except BaseException:
        if speaker:
            speaker.cancel()
        raise

    keep = reply + (f"\n(context: {' | '.join(notes)})" if notes else "")  # lets "apply to the first one" work next turn
    session.history += [{"role": "user", "content": text}, {"role": "assistant", "content": keep[:1500]}]
    if session.persist:
        session.conversation_id = await store.save_turn(session.client_id, session.conversation_id, text, reply, ui)
    await emit({"type": "state", "state": "idle"})
