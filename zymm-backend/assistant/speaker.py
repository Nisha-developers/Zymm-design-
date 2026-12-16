"""Turns the streaming reply text into streaming speech: text -> sentences -> Kokoro -> audio.chunk frames.
Sentence by sentence, so Zymm starts talking after the first sentence instead of after the whole reply."""
import asyncio
import logging
import re

from . import tts

log = logging.getLogger(__name__)
SENTENCE_END = re.compile(r"(?<=[.!?])\s+")
MIN_CHARS = 12  # shorter fragments are merged into the next sentence


def speakable(text):
    text = re.sub(r"https?://\S+", "", text)
    return re.sub(r"\s+", " ", re.sub(r"[*_#`~>|]", "", text)).strip()


class Speaker:
    def __init__(self, emit):
        self.emit, self.q, self.buf, self.pending, self.failed = emit, asyncio.Queue(), "", "", False
        self.task = asyncio.create_task(self._run())

    def feed(self, piece):
        self.buf += piece
        *done, self.buf = SENTENCE_END.split(self.buf)
        for s in done:
            self._queue(s)

    def _queue(self, s):
        s = speakable(s)
        if s:
            self.pending = f"{self.pending} {s}".strip()
            if len(self.pending) >= MIN_CHARS:
                self.q.put_nowait(self.pending)
                self.pending = ""

    async def finish(self):
        """Flush what's left and wait until all speech has been generated and sent."""
        self._queue(self.buf)
        self.buf = ""
        if self.pending:
            self.q.put_nowait(self.pending)
            self.pending = ""
        self.q.put_nowait(None)
        await self.task

    def cancel(self):
        self.task.cancel()

    async def _run(self):
        while (sentence := await self.q.get()) is not None:
            if self.failed:
                continue
            try:
                async for frame in tts.stream(sentence):
                    await self.emit({"type": "audio.chunk", "data": frame})
            except tts.TtsError as e:
                self.failed = True  # the text reply still works; just no voice for the rest of this turn
                log.warning("Voice is off for this turn: %s", e)
