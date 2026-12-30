-- ============================================================
-- ALLENKI.SYS — Supabase Schema & Storage Setup
-- Run this in your Supabase Dashboard -> SQL Editor
-- ============================================================

-- 1. Experience & Leadership table (with proof document URLs)
create table if not exists public.experience_items (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('Internship', 'Leadership')),
  organization text not null,
  role text not null,
  period text not null,
  badge text,
  summary text not null,
  offer_letter_url text,
  certificate_url text,
  verification_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.experience_items enable row level security;

-- Public read access for portfolio visitors
create policy "Public can read experience_items"
  on public.experience_items
  for select
  to anon, authenticated
  using (true);

-- Authenticated admin write access
create policy "Authenticated admin can insert experience_items"
  on public.experience_items
  for insert
  to authenticated
  with check (true);

create policy "Authenticated admin can update experience_items"
  on public.experience_items
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated admin can delete experience_items"
  on public.experience_items
  for delete
  to authenticated
  using (true);

-- 2. Public Storage Bucket for Offer Letters & Certificates
insert into storage.buckets (id, name, public)
values ('proofs', 'proofs', true)
on conflict (id) do nothing;

create policy "Public can view proof files"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'proofs');

create policy "Authenticated admin can upload proof files"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'proofs');

create policy "Authenticated admin can delete proof files"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'proofs');
