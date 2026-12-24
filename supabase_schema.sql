-- Supabase Schema for LookMyHolidays

-- 1. Create booking table (For Bookings and Enquiries)
create table if not exists public.booking (
  id uuid not null default gen_random_uuid(),
  created_at timestamp with time zone not null default timezone('utc'::text, now()),
  name text not null,
  phone text not null,
  email text not null,
  destination text null,
  travel_date date null,
  message text null,
  constraint contact_enquiries_pkey primary key (id)
);

-- Enable RLS
alter table public.booking enable row level security;

-- RLS Policies for booking
drop policy if exists "Allow public inserts" on public.booking;
create policy "Allow public inserts" on public.booking
  for insert
  with check (true);

drop policy if exists "Allow read access" on public.booking;
create policy "Allow read access" on public.booking
  for select
  using (
    (auth.jwt()->>'email' = email)
    or
    (auth.jwt()->>'role' = 'service_role')
  );


-- 2. Create searches table (For tracking search queries and parameters)
create table if not exists public.searches (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  destination text not null,
  check_in date,
  travellers text
);

-- Enable RLS
alter table public.searches enable row level security;

-- RLS Policies for searches
drop policy if exists "Allow public inserts" on public.searches;
create policy "Allow public inserts" on public.searches 
  for insert 
  with check (true);

drop policy if exists "Allow read access" on public.searches;
create policy "Allow read access" on public.searches 
  for select 
  using (auth.uid() is not null);


-- 3. Create newsletter_subscriptions table (For capturing newsletter emails)
create table if not exists public.newsletter_subscriptions (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  email text not null unique
);

-- Enable RLS
alter table public.newsletter_subscriptions enable row level security;

-- RLS Policies for newsletter_subscriptions
drop policy if exists "Allow public inserts" on public.newsletter_subscriptions;
create policy "Allow public inserts" on public.newsletter_subscriptions 
  for insert 
  with check (true);

drop policy if exists "Allow read access" on public.newsletter_subscriptions;
create policy "Allow read access" on public.newsletter_subscriptions 
  for select 
  using (auth.uid() is not null);


-- 4. Create general_inquiries table (For the main Contact Us section)
create table if not exists public.general_inquiries (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  phone text not null,
  email text not null,
  destination text,
  travel_date date,
  message text,
  user_id uuid default auth.uid()
);

-- Enable RLS
alter table public.general_inquiries enable row level security;

-- RLS Policies for general_inquiries
drop policy if exists "Allow public inserts" on public.general_inquiries;
create policy "Allow public inserts" on public.general_inquiries 
  for insert 
  with check (true);

drop policy if exists "Allow read access" on public.general_inquiries;
create policy "Allow read access" on public.general_inquiries
  for select
  using (
    (auth.uid() is not null and auth.uid() = user_id)
    or
    (auth.jwt()->>'role' = 'service_role')
  );


-- 5. Create destinations table (Public catalog)
create table if not exists public.destinations (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  country text not null,
  img text not null,
  price text not null
);

-- Enable RLS
alter table public.destinations enable row level security;

-- RLS Policies for destinations
drop policy if exists "Allow public read access" on public.destinations;
create policy "Allow public read access" on public.destinations
  for select
  using (true);


-- 6. Create packages table (Public catalog)
create table if not exists public.packages (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  nights text not null,
  img text not null,
  price text not null,
  tag text,
  incl text[]
);

-- Enable RLS
alter table public.packages enable row level security;

-- RLS Policies for packages
drop policy if exists "Allow public read access" on public.packages;
create policy "Allow public read access" on public.packages
  for select
  using (true);
