insert into storage.buckets (id, name, public) values ('menu-images', 'menu-images', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('gallery', 'gallery', true) on conflict (id) do nothing;

create policy "public read menu images" on storage.objects for select using (bucket_id in ('menu-images','gallery'));
create policy "admin upload menu images" on storage.objects for insert with check (bucket_id in ('menu-images','gallery') and public.is_admin());
create policy "admin update menu images" on storage.objects for update using (bucket_id in ('menu-images','gallery') and public.is_admin());
create policy "admin delete menu images" on storage.objects for delete using (bucket_id in ('menu-images','gallery') and public.is_admin());
