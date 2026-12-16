# Setting up Kokoro (Zymm's voice)

Zymm talks to Kokoro-FastAPI, a small server that wraps the Kokoro-82M model. It streams speech as raw 24 kHz audio.

## 1. Run the server (easiest: Docker)
Install Docker Desktop (Windows/macOS) and start it, then:
```
docker run -p 8880:8880 ghcr.io/remsky/kokoro-fastapi-cpu:latest
```
With an NVIDIA graphics card (faster):
```
docker run --gpus all -p 8880:8880 ghcr.io/remsky/kokoro-fastapi-gpu:latest
```
The first start downloads the image (a few GB) and takes a while. Keep this terminal open.
No Docker? The project's GitHub page (remsky/Kokoro-FastAPI) also has start scripts that run it without Docker.

## 2. Check it
From the zymm-backend folder, with the venv active:
```
python manage.py check_kokoro
```
It should report seconds of speech.

## Settings (environment variables, all optional)
- `KOKORO_URL` default `http://127.0.0.1:8880`
- `KOKORO_VOICE` default `af_bella` (other voices: try `af_heart`, `am_michael`)
- `TTS_BACKEND` set to `off` to run text-only with no voice

## If you hear nothing
- The Django terminal prints "Voice is off for this turn: Kokoro isn't running". The text reply still works.
- Browsers only play audio after you've clicked something on the page, so tap the mic or a topic first.
