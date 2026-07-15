-- Beauty community schema for Supabase/PostgreSQL
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  bio text,
  avatar_url text,
  skin_type text not null check (skin_type in ('Dry','Oily','Combination','Sensitive')),
  skin_undertone text not null check (skin_undertone in ('Cool','Warm','Neutral')),
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  brand_name text not null,
  product_name text not null,
  category text not null,
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  media_url text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.routine_steps (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  step_number integer not null check (step_number > 0),
  step_instruction text not null,
  product_id uuid references public.products(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (post_id, step_number)
);

create table if not exists public.vanity_products (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (profile_id, product_id)
);

create table if not exists public.saved_routines (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  post_id uuid not null references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (profile_id, post_id)
);

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.posts enable row level security;
alter table public.routine_steps enable row level security;
alter table public.vanity_products enable row level security;
alter table public.saved_routines enable row level security;

create policy "Profiles are public" on public.profiles for select using (true);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Products are public" on public.products for select using (true);
create policy "Posts are public" on public.posts for select using (true);
create policy "Steps are public" on public.routine_steps for select using (true);
create policy "Creators insert posts" on public.posts for insert with check (auth.uid() = user_id);
create policy "Creators insert steps" on public.routine_steps for insert with check (exists (select 1 from public.posts p where p.id = post_id and p.user_id = auth.uid()));
create policy "Manage own vanity" on public.vanity_products for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);
create policy "Manage own saved routines" on public.saved_routines for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);
