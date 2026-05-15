alter table public.profiles enable row level security;
alter table public.menu_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;
alter table public.gallery_images enable row level security;
alter table public.cafe_settings enable row level security;

create or replace function public.is_admin() returns boolean language sql stable security definer as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create policy "public can read menu" on public.menu_items for select using (true);
create policy "admin manage menu" on public.menu_items for all using (public.is_admin()) with check (public.is_admin());
create policy "profiles own read" on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "profiles own update" on public.profiles for update using (auth.uid() = id or public.is_admin()) with check (auth.uid() = id or public.is_admin());
create policy "customers create orders" on public.orders for insert with check (auth.uid() = user_id or user_id is null);
create policy "customers read own orders" on public.orders for select using (user_id = auth.uid() or public.is_admin());
create policy "admin update orders" on public.orders for update using (public.is_admin()) with check (public.is_admin());
create policy "order item insert" on public.order_items for insert with check (true);
create policy "order item read" on public.order_items for select using (public.is_admin() or exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
create policy "booking insert" on public.bookings for insert with check (auth.uid() = user_id or user_id is null);
create policy "booking read" on public.bookings for select using (public.is_admin() or user_id = auth.uid());
create policy "booking admin update" on public.bookings for update using (public.is_admin()) with check (public.is_admin());
create policy "review insert" on public.reviews for insert with check (auth.uid() = user_id or user_id is null);
create policy "public read published reviews" on public.reviews for select using (is_published or public.is_admin());
create policy "admin manage reviews" on public.reviews for all using (public.is_admin()) with check (public.is_admin());
create policy "public read gallery" on public.gallery_images for select using (is_published or public.is_admin());
create policy "admin manage gallery" on public.gallery_images for all using (public.is_admin()) with check (public.is_admin());
create policy "public read settings" on public.cafe_settings for select using (true);
create policy "admin manage settings" on public.cafe_settings for all using (public.is_admin()) with check (public.is_admin());
