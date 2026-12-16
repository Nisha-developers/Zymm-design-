from django.urls import path
from assistant import assistant_api as a, views as v

urlpatterns = [
    path("api/health", v.health),
    path("api/assistant/session", a.session),
    path("api/assistant/message", a.message),
    path("api/assistant/transcribe", a.transcribe),
    path("api/assistant/speak", a.speak),
    path("api/jobs/search", v.jobs_search),
    path("api/jobs/<int:job_id>", v.job_detail),
    path("api/resumes", v.resumes),
    path("api/resumes/<int:rid>", v.resume_detail),
    path("api/resumes/<int:rid>/export", v.resume_export),
    path("api/resume-templates", v.resume_templates),
    path("api/applications", v.applications),
    path("api/conversations", v.conversations),
    path("api/conversations/<int:cid>", v.conversation_detail),
    path("api/sync/conversations", v.sync_list),
    path("api/sync/conversations/<str:eid>", v.sync_conversation),
    path("api/extension/queue", v.extension_queue),
    path("api/extension/applications/<int:aid>/result", v.extension_result),
]
