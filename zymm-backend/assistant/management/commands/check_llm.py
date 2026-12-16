import asyncio
from django.core.management.base import BaseCommand, CommandError
from assistant import llm


class Command(BaseCommand):
    help = "Check that the OpenRouter key works and the model answers."

    def handle(self, *args, **opts):
        try:
            reply = asyncio.run(llm.ping())
        except llm.LlmError as e:
            raise CommandError(f"{e}  (model {llm.OPENROUTER_MODEL})")
        self.stdout.write(self.style.SUCCESS(f"OpenRouter works. {llm.OPENROUTER_MODEL} answered: {reply!r}"))
