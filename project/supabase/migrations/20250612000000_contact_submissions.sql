-- Contact form submissions for TD General Construction
-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query)

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text default '',
  service text default '',
  message text not null,
  status text not null default 'new'
);

alter table public.contact_submissions enable row level security;

-- Submissions are written only by the submit-contact Edge Function (service role).
-- No public read/write policies — view entries in Supabase Table Editor.

create index if not exists contact_submissions_created_at_idx
  on public.contact_submissions (created_at desc);
