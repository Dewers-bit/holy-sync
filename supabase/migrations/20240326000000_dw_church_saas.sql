-- Dw Church SaaS Database Schema

-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- 1. CHURCHES TABLE (Multi-tenancy Root)
create table if not exists public.churches (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text unique not null,
  plan_type text default 'small' check (plan_type in ('small', 'medium', 'large')),
  subscription_status text default 'trial' check (subscription_status in ('trial', 'active', 'past_due', 'canceled')),
  trial_end_date timestamp with time zone default (now() + interval '5 days'),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- 2. PROFILES TABLE (RBAC)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  church_id uuid references public.churches on delete cascade,
  full_name text,
  role text default 'member' check (role in ('super_admin', 'admin', 'leader', 'member')),
  avatar_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- 3. DEPARTMENTS
create table if not exists public.departments (
  id uuid default uuid_generate_v4() primary key,
  church_id uuid references public.churches on delete cascade not null,
  name text not null,
  description text,
  leader_id uuid references public.profiles(id) on delete set null,
  created_at timestamp with time zone default now()
);

-- 4. CELLS (Small Groups)
create table if not exists public.cells (
  id uuid default uuid_generate_v4() primary key,
  church_id uuid references public.churches on delete cascade not null,
  name text not null,
  address text,
  meeting_day text,
  leader_id uuid references public.profiles(id) on delete set null,
  created_at timestamp with time zone default now()
);

-- 5. MEMBERS
create table if not exists public.members (
  id uuid default uuid_generate_v4() primary key,
  church_id uuid references public.churches on delete cascade not null,
  full_name text not null,
  email text,
  phone text,
  status text default 'novo_convertido',
  department_id uuid references public.departments(id) on delete set null,
  cell_id uuid references public.cells(id) on delete set null,
  is_verified boolean default false,
  created_at timestamp with time zone default now()
);

-- 6. POSTS (Feed)
create table if not exists public.posts (
  id uuid default uuid_generate_v4() primary key,
  church_id uuid references public.churches on delete cascade not null,
  author_id uuid references public.profiles(id) on delete cascade not null,
  content text not null,
  image_url text,
  type text default 'image',
  likes_count integer default 0,
  created_at timestamp with time zone default now()
);

-- 7. EVENTS
create table if not exists public.events (
  id uuid default uuid_generate_v4() primary key,
  church_id uuid references public.churches on delete cascade not null,
  title text not null,
  description text,
  start_time timestamp with time zone not null,
  end_time timestamp with time zone,
  location text,
  image_url text,
  created_at timestamp with time zone default now()
);

-- 8. FINANCES (Tithes/Offerings)
create table if not exists public.finances (
  id uuid default uuid_generate_v4() primary key,
  church_id uuid references public.churches on delete cascade not null,
  member_id uuid references public.members(id) on delete set null,
  amount decimal(12,2) not null,
  type text check (type in ('tithe', 'offering', 'donation', 'expense')),
  description text,
  date date default current_date,
  created_at timestamp with time zone default now()
);

-- ROW LEVEL SECURITY (RLS) policies

-- Enable RLS on all tables
alter table public.churches enable row level security;
alter table public.profiles enable row level security;
alter table public.departments enable row level security;
alter table public.cells enable row level security;
alter table public.members enable row level security;
alter table public.posts enable row level security;
alter table public.events enable row level security;
alter table public.finances enable row level security;

-- Policies for churches
create policy "Users can view their own church" 
on public.churches for select 
using ( id in (select church_id from public.profiles where id = auth.uid()) );

create policy "Super Admins can manage all churches"
on public.churches for all
using ( (select role from public.profiles where id = auth.uid()) = 'super_admin' );

-- Generic policy for multitenancy (church_id column required)
-- Members of a church can read data from their church
-- Leaders and Admins can manage data from their church

create policy "Church data isolation select" 
on public.members for select 
using ( church_id in (select church_id from public.profiles where id = auth.uid()) );

create policy "Church data isolation insert" 
on public.members for insert 
with check ( church_id in (select church_id from public.profiles where id = auth.uid()) );

-- ... repeating for other tables

-- FUNCTIONS for limitations

create or replace function public.check_plan_limits()
returns trigger as $$
declare
  member_count integer;
  plan_limit integer;
  church_plan text;
begin
  select plan_type into church_plan from public.churches where id = NEW.church_id;
  
  if church_plan = 'small' then plan_limit := 50;
  elsif church_plan = 'medium' then plan_limit := 200;
  else plan_limit := 1000000;
  end if;

  select count(*) into member_count from public.members where church_id = NEW.church_id;

  if member_count >= plan_limit then
    raise exception 'Plan limit reached. Upgrade your plan to add more members.';
  end if;

  return NEW;
end;
$$ language plpgsql;

create trigger check_member_limit_trigger
before insert on public.members
for each row execute function public.check_plan_limits();
