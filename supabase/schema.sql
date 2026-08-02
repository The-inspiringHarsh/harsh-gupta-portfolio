-- Run this file once in the Supabase SQL Editor.
-- Only the email below can read or manage messages.

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 320),
  organization text check (organization is null or char_length(organization) <= 160),
  opportunity_type text check (opportunity_type is null or char_length(opportunity_type) <= 120),
  message text not null check (char_length(message) between 1 and 5000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists contact_submissions_created_at_idx
  on public.contact_submissions (created_at desc);

alter table public.contact_submissions enable row level security;

drop policy if exists "Anyone can submit contact messages" on public.contact_submissions;
create policy "Anyone can submit contact messages"
  on public.contact_submissions
  for insert
  to anon, authenticated
  with check (is_read = false);

drop policy if exists "Only Harsh can read contact messages" on public.contact_submissions;
create policy "Only Harsh can read contact messages"
  on public.contact_submissions
  for select
  to authenticated
  using (lower((select auth.jwt() ->> 'email')) = 'the.harshgupta23@gmail.com');

drop policy if exists "Only Harsh can update contact messages" on public.contact_submissions;
create policy "Only Harsh can update contact messages"
  on public.contact_submissions
  for update
  to authenticated
  using (lower((select auth.jwt() ->> 'email')) = 'the.harshgupta23@gmail.com')
  with check (lower((select auth.jwt() ->> 'email')) = 'the.harshgupta23@gmail.com');

drop policy if exists "Only Harsh can delete contact messages" on public.contact_submissions;
create policy "Only Harsh can delete contact messages"
  on public.contact_submissions
  for delete
  to authenticated
  using (lower((select auth.jwt() ->> 'email')) = 'the.harshgupta23@gmail.com');

revoke all on table public.contact_submissions from anon, authenticated;
grant insert (full_name, email, organization, opportunity_type, message)
  on table public.contact_submissions to anon, authenticated;
grant select, delete on table public.contact_submissions to authenticated;
grant update (is_read) on table public.contact_submissions to authenticated;
