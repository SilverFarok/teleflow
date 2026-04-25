# Telegram AI Assistant + Admin Panel

MVP на Next.js App Router: Telegram bot webhook, OpenAI-compatible AI replies, Supabase storage, and a small admin panel.

## What is included

- `/api/telegram-webhook` receives Telegram updates, parses text messages, generates AI replies, sends them back, and stores the conversation.
- `/dashboard` shows message count, user count, auto-reply status, and latest conversations.
- `/messages` lists saved user messages and bot responses newest first.
- `/settings` edits the system prompt, auto-reply toggle, fallback message, and max response length.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` from `.env.example` and fill in values:

```bash
cp .env.example .env.local
```

Required values:

- `TELEGRAM_BOT_TOKEN`: from BotFather.
- `TELEGRAM_WEBHOOK_SECRET`: any strong random string. Optional, but recommended.
- `OPENAI_API_KEY`: OpenAI or compatible provider key.
- `OPENAI_BASE_URL`: optional for OpenAI-compatible providers.
- `OPENAI_MODEL`: optional, defaults to `gpt-4o-mini`.
- `SUPABASE_URL`: Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only key used by the app for database reads/writes.
- `SUPABASE_ANON_KEY`: included for future client-side use, not required by the current server-rendered MVP.

3. In Supabase SQL Editor, run:

```sql
-- Paste the contents of supabase/schema.sql
```

4. Start the app:

```bash
npm run dev
```

5. Expose your local app for Telegram during development with a tunnel such as ngrok:

```bash
ngrok http 3000
```

6. Register the Telegram webhook:

```bash
curl "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook" \
  -d "url=https://<your-domain>/api/telegram-webhook" \
  -d "secret_token=<TELEGRAM_WEBHOOK_SECRET>"
```

## Project structure

```text
app/
  api/telegram-webhook/route.ts
  dashboard/
  messages/
  settings/
components/
lib/
supabase/schema.sql
types/
```

## Notes

- No auth is included by design for this MVP. Deploy behind private access or add auth before exposing the admin panel publicly.
- Row Level Security is enabled in the schema. The app uses `SUPABASE_SERVICE_ROLE_KEY` on the server, so public policies are not needed for this MVP.
- If auto-reply is disabled, incoming Telegram messages are saved with an empty bot response and no Telegram reply is sent.
- If the AI provider fails, the fallback message is sent and saved.
