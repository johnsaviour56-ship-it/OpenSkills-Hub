-- OpenSkills Hub Database Schema
-- Run this in your Supabase SQL editor to set up the database

-- Profiles (extends Supabase auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null,
  role text not null check (role in ('admin', 'trainer', 'learner')) default 'learner',
  created_at timestamptz default now()
);

-- Courses
create table public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  trainer_id uuid references public.profiles(id),
  duration_weeks int,
  start_date date,
  end_date date,
  created_at timestamptz default now()
);

-- Learners
create table public.learners (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text unique not null,
  phone text,
  gender text check (gender in ('male', 'female', 'other', 'prefer_not_to_say')),
  age_range text check (age_range in ('under_18', '18_24', '25_34', '35_44', '45_plus')),
  course_id uuid references public.courses(id),
  archived boolean default false,
  created_at timestamptz default now()
);

-- Attendance
create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid references public.learners(id) on delete cascade not null,
  course_id uuid references public.courses(id) on delete cascade not null,
  date date not null,
  present boolean not null default false,
  created_at timestamptz default now(),
  unique (learner_id, course_id, date)
);

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.learners enable row level security;
alter table public.attendance enable row level security;

-- Policies: authenticated users can read all data
create policy "Authenticated users can read profiles"
  on public.profiles for select to authenticated using (true);

create policy "Authenticated users can read courses"
  on public.courses for select to authenticated using (true);

create policy "Authenticated users can read learners"
  on public.learners for select to authenticated using (true);

create policy "Authenticated users can read attendance"
  on public.attendance for select to authenticated using (true);

-- Policies: admins and trainers can write
create policy "Admins can manage courses"
  on public.courses for all to authenticated
  using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

create policy "Admins and trainers can manage learners"
  on public.learners for all to authenticated
  using (
    exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'trainer'))
  );

create policy "Admins and trainers can manage attendance"
  on public.attendance for all to authenticated
  using (
    exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'trainer'))
  );

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', 'New User'), 'learner');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
