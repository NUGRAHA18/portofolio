-- Portfolio API — database schema (Supabase / PostgreSQL)
-- Idempotent: safe to run more than once (npm run db:migrate, or paste into the Supabase SQL editor).
--
-- One table. Top-level fields that the site filters/sorts on are real columns;
-- the long-form documentation sections are stored as JSONB because they are
-- only ever read and written as a whole together with the project.

create table if not exists public.projects (
  id                   text primary key,               -- display code, e.g. 'PRJ-07'
  slug                 text not null unique,
  title                text not null,
  subtitle             text not null default '',
  summary              text not null default '',
  category             text not null,
  secondary_categories text[] not null default '{}',
  year                 integer not null,
  status               text not null,
  featured             boolean not null default false,
  featured_layout      text,                            -- 'lead' | 'wide' | 'compact'
  tech_stack           text[] not null default '{}',
  schematic_variant    text not null,
  is_placeholder_data  boolean not null default false,
  placeholder_notice   text,
  overview             jsonb,
  technical            jsonb,
  process              jsonb,
  visuals              jsonb,
  results              jsonb,
  links                jsonb,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),

  constraint projects_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint projects_id_format   check (id ~ '^PRJ-[0-9]{2,}$')
);

create index if not exists projects_year_idx on public.projects (year desc);

-- Keep updated_at current on every UPDATE.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- The API connects with the database owner role, which bypasses RLS.
-- Enabling RLS with no policies blocks the public Supabase REST/anon key from
-- reading or writing this table directly, so the API stays the only way in.
alter table public.projects enable row level security;
