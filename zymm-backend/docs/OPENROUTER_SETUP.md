# AI model (Qwen3-8B through OpenRouter)

Zymm's brain is Qwen3-8B, used through OpenRouter's API. Nothing is downloaded to your computer.

1. Create an account at https://openrouter.ai and make a key: https://openrouter.ai/keys
2. Put the key in the `.env` file next to `manage.py` (copy `.env.example` to `.env`):
   `OPENROUTER_API_KEY=your-key-here`
3. Check it works: `python manage.py check_llm`

Notes
- The model name is `OPENROUTER_MODEL`. The default is `qwen/qwen3-8b:free`. Free models are rate-limited and can be busy or removed;
  if you see "busy" or "not found", try `qwen/qwen3-8b` (paid, very cheap) in `.env`.
- Never put the key in the frontend. It stays on the server, as slide 18 of the PDF requires.
- Without a key the app still works in demo mode (`LLM_BACKEND=stub`, or switch the frontend to mock data).
