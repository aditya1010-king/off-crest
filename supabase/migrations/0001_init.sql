-- OFF CREST — Phase 2 initial schema
-- Run this in the Supabase SQL editor (or via `supabase db push` if using the CLI).
--
-- Tables: shipping_addresses, orders, order_items.
-- Products intentionally stay in the local JSON data layer for now (see
-- src/lib/products.ts) - order_items references products by id/slug/name/image
-- as plain columns rather than a foreign key, so migrating products to
-- Supabase later only means adding a `product_id uuid references products(id)`
-- column - no rework of this schema.

create extension if not exists "pgcrypto";

create type order_status as enum (
  'pending',
  'confirmed',
  'processing',
  'shipped',
  'delivered',
  'cancelled'
);

create table shipping_addresses (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text not null,
  address text not null,
  city text not null,
  state text not null,
  pincode text not null,
  created_at timestamptz not null default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  shipping_address_id uuid not null references shipping_addresses(id) on delete restrict,
  subtotal numeric(10, 2) not null check (subtotal >= 0),
  shipping numeric(10, 2) not null default 0 check (shipping >= 0),
  total numeric(10, 2) not null check (total >= 0),
  status order_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index orders_created_at_idx on orders (created_at desc);
create index orders_status_idx on orders (status);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  -- Loose reference to the JSON product catalog (see note above), not a FK.
  product_id text not null,
  product_slug text not null,
  product_name text not null,
  product_image text,
  size text not null,
  quantity integer not null check (quantity > 0),
  price numeric(10, 2) not null check (price >= 0),
  created_at timestamptz not null default now()
);

create index order_items_order_id_idx on order_items (order_id);

-- Keep updated_at current on every order status change.
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger orders_set_updated_at
  before update on orders
  for each row
  execute function set_updated_at();

-- Row Level Security.
--
-- IMPORTANT: the OFF CREST app itself never uses the anon key - every
-- Supabase call (order creation via /api/orders, the owner dashboard)
-- goes through the service role key server-side (see
-- src/lib/supabase/server.ts), which bypasses RLS entirely regardless of
-- the policies below.
--
-- The anon INSERT-only policies here exist as defense-in-depth: if the
-- anon key is ever exposed to the browser in a future change (e.g. a
-- direct client-side Supabase call), the worst it could do is create new
-- orders - it still could not read, update, or delete anything, since no
-- anon SELECT/UPDATE/DELETE policy is defined.

alter table shipping_addresses enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

create policy "anon can insert shipping address"
  on shipping_addresses for insert
  to anon
  with check (true);

create policy "anon can insert order"
  on orders for insert
  to anon
  with check (true);

create policy "anon can insert order items"
  on order_items for insert
  to anon
  with check (true);
