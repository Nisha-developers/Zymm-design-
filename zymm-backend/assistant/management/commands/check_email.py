from django.conf import settings
from django.core.mail import send_mail
from django.core.management.base import BaseCommand, CommandError


class Command(BaseCommand):
    help = "Send a test email: python manage.py check_email you@example.com"

    def add_arguments(self, parser):
        parser.add_argument("to")

    def handle(self, *args, **opts):
        try:
            send_mail("Zymm test email", "If you can read this, Zymm can send applications.", settings.DEFAULT_FROM_EMAIL, [opts["to"]], fail_silently=False)
        except Exception as e:
            raise CommandError(f"Could not send: {e}. Check the EMAIL_* settings (see docs/EMAIL_SETUP.md).")
        where = "printed in this terminal (no EMAIL_HOST set)" if "console" in settings.EMAIL_BACKEND else f"sent through {settings.EMAIL_HOST}"
        self.stdout.write(self.style.SUCCESS(f"Test email {where}."))
