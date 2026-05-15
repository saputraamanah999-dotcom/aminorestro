create extension if not exists "pgcrypto";

create type public.app_role as enum ('customer','admin');
create type public.order_status as enum ('pending','confirmed','preparing','ready','delivering','completed','cancelled');
create type public.booking_status as enum ('pending','confirmed','seated','completed','cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  phone text,
  role public.app_role not null default 'customer',
  is_online boolean not null default false,
  last_seen_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null,
  price integer not null check (price >= 0),
  category text not null,
  image_url text,
  is_available boolean not null default true,
  labels text[] not null default '{}',
  sort_order integer not null default 100,
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  address text not null,
  notes text,
  status public.order_status not null default 'pending',
  total integer not null check (total >= 0),
  latitude double precision,
  longitude double precision,
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  menu_item_id uuid references public.menu_items(id) on delete set null,
  name text not null,
  price integer not null,
  quantity integer not null check (quantity > 0)
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  phone text not null,
  guests integer not null check (guests between 1 and 30),
  booking_at timestamptz not null,
  notes text,
  status public.booking_status not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  admin_reply text,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text not null,
  category text not null default 'cafe',
  sort_order integer not null default 100,
  is_published boolean not null default true
);

create table public.cafe_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value jsonb not null default '{}'::jsonb
);

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email), new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

alter publication supabase_realtime add table public.orders;
alter publication supabase_realtime add table public.bookings;
alter publication supabase_realtime add table public.profiles;
