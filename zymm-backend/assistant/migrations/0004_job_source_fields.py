from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("assistant", "0003_conversation_agent_conversation_external_id_and_more"),
    ]

    operations = [
        migrations.AddField(
            model_name="job",
            name="source",
            field=models.CharField(default="local", max_length=30),
        ),
        migrations.AddField(
            model_name="job",
            name="source_url",
            field=models.URLField(blank=True, max_length=500, null=True, unique=True),
        ),
    ]
