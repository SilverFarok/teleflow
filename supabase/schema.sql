create extension if not exists "pgcrypto";

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  telegram_user_id text not null,
  username text,
  user_message text not null,
  bot_response text,
  created_at timestamptz not null default now()
);

create index if not exists messages_created_at_idx on public.messages (created_at desc);
create index if not exists messages_telegram_user_id_idx on public.messages (telegram_user_id);

create table if not exists public.settings (
  id integer primary key default 1,
  system_prompt text not null,
  auto_reply_enabled boolean not null default true,
  fallback_message text not null,
  max_response_length integer not null default 700,
  updated_at timestamptz not null default now(),
  constraint single_settings_row check (id = 1),
  constraint max_response_length_range check (max_response_length between 100 and 4000)
);

insert into public.settings (
  id,
  system_prompt,
  auto_reply_enabled,
  fallback_message,
  max_response_length
)
values (
  1,
  'You are a helpful Telegram AI assistant. Reply clearly, briefly, and in the user''s language.',
  true,
  'Sorry, I could not generate a response right now. Please try again later.',
  700
)
on conflict (id) do nothing;

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  telegram_user_id text not null unique,
  username text,
  first_seen_at timestamptz not null default now()
);

alter table public.messages enable row level security;
alter table public.settings enable row level security;
alter table public.users enable row level security;

-- This MVP uses SUPABASE_SERVICE_ROLE_KEY on the server, so no public RLS policies are required.
