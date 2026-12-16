# Real applications by email

When a user confirms an application, Zymm emails the employer an introduction with the resume attached (PDF, or Word if the server has
no PDF engine). The email is sent from Zymm's address; the applicant's own email is set as Reply-To, so replies go to the applicant.

Which jobs can be emailed? Jobs that have an application email. Load your real jobs with `python manage.py import_jobs jobs.csv`
(see `sample_jobs.csv`). Jobs without an email stay "Queued" for the browser extension.

## Test without sending anything (default)
With no `EMAIL_HOST` set, emails are only printed in the terminal where the backend runs.
- `python manage.py seed_jobs --with-email` gives the sample jobs fake `.example` addresses so you can watch an application being "sent".
- `python manage.py check_email you@example.com` prints a test email.

## Really send
Put your mail account in `.env`: `EMAIL_HOST`, `EMAIL_PORT` (587), `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `EMAIL_USE_TLS=1`,
and `DEFAULT_FROM_EMAIL` (for example `Zymm <applications@yourdomain.com>`).
Gmail needs an "app password", not your normal password. Services like SendGrid, Mailgun or AWS SES are better for production,
and you should set up SPF/DKIM for your domain so the emails don't land in spam. Then run `python manage.py check_email your@email`.

## Safety built in
- Nothing is sent until the user confirms. The address comes from the job in the database, never from the AI.
- Text typed into a resume cannot add email headers or recipients.
- At most 50 application emails per user per day (`MAX_APPLICATION_EMAILS_PER_DAY`).
- Failures are recorded on the application (status "Failed" with a plain-language note) and details go only to the server log.
