from channels.db import database_sync_to_async
from .models import Conversation, Message

NEW_TITLE = "New conversation"
HISTORY_LIMIT = 12


@database_sync_to_async
def save_turn(client_id, conversation_id, user_text, reply, ui_results):
    conv = Conversation.objects.filter(id=conversation_id, client_id=client_id).first() if conversation_id else None
    conv = conv or Conversation.objects.create(client_id=client_id, title=user_text[:80])
    if conv.title == NEW_TITLE:
        conv.title = user_text[:80]
    Message.objects.create(conversation=conv, role="user", text=user_text)
    Message.objects.create(conversation=conv, role="assistant", text=reply, tool_result=ui_results or None)
    conv.save(update_fields=["title", "updated_at"])
    return conv.id


@database_sync_to_async
def create_conversation(client_id):
    return Conversation.objects.create(client_id=client_id, title=NEW_TITLE).id


@database_sync_to_async
def load_history(client_id, conversation_id):
    """Rebuild the model's chat history from saved messages (HTTP is stateless). Job ids are re-attached so "apply to the first one" works."""
    conv = Conversation.objects.filter(id=conversation_id, client_id=client_id).first() if conversation_id else None
    if not conv:
        return None, []
    out = []
    for m in conv.messages.order_by("-created_at", "-id")[:HISTORY_LIMIT][::-1]:
        text = m.text
        if m.role == "assistant":
            jobs = next((r["data"]["items"] for r in (m.tool_result or []) if r.get("kind") == "jobs"), [])
            if jobs:
                text += "\n(context: search_jobs results: " + "; ".join(f"id={j['id']} {j['title']} at {j['company']}" for j in jobs) + ")"
        out.append({"role": m.role, "content": text[:1500]})
    return conv.id, out
