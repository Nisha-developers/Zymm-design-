import threading
from django.core.management.base import BaseCommand, CommandError
from assistant import tts


class Command(BaseCommand):
    help = "Check that the Kokoro server is running and can speak."

    def handle(self, *args, **opts):
        try:
            audio = b"".join(tts._read("Hello, I am Zymm.", threading.Event()))
        except tts.TtsError as e:
            raise CommandError(f"{e}  (looking at {tts.KOKORO_URL})")
        if not audio:
            raise CommandError("Kokoro answered but sent no audio. Check the voice name (KOKORO_VOICE).")
        self.stdout.write(self.style.SUCCESS(f"Kokoro is reachable at {tts.KOKORO_URL}: {len(audio) / 48000:.1f}s of speech, voice {tts.KOKORO_VOICE}"))
