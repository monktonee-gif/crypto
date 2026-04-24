# Custom ChatGPT-Style Chatbot

A simple web chatbot that uses the OpenAI API with a configurable model.

## 1) Setup

```bash
npm install
cp .env.example .env
```

Then set your API key in `.env`:

```bash
OPENAI_API_KEY=your_key_here
MODEL=gpt-4.1-mini
PORT=3000
```

## 2) Run

```bash
npm start
```

Open: http://localhost:3000

## Notes

- Keep your API key in `.env` (never hardcode it in client-side JS).
- You can change `MODEL` to any model your account has access to.
