-- Starter schema for the SkinSync backend.
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  password_hash text not null,
  skin_type text,
  age integer,
  habits text,
  created_at timestamptz not null default now()
);

create table if not exists public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  skin_type text not null,
  skin_concerns text,
  sensitivity text,
  age integer,
  habits text,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text,
  description text,
  skin_type text,
  skin_concerns text,
  price numeric(10,2),
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.routines (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  quiz_result_id uuid references public.quiz_results(id) on delete set null,
  routine_name text,
  routine_type text,
  time_of_day text not null check (time_of_day in ('morning','evening')),
  routine_steps jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.progress_logs (
  id uuid primary key default gen_random_uuid(),
  routine_id uuid not null references public.routines(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  log_date date not null default current_date,
  completed boolean not null default false,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.chat_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  message text not null,
  response text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_quiz_results_user_id on public.quiz_results(user_id);
create index if not exists idx_routines_user_id on public.routines(user_id);
create index if not exists idx_progress_logs_user_id on public.progress_logs(user_id);
create index if not exists idx_chat_history_user_id on public.chat_history(user_id);
create index if not exists idx_products_skin_type on public.products(skin_type);