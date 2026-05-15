insert into public.menu_items (name, slug, description, price, category, image_url, labels, sort_order) values
('Amino Signature Latte', 'amino-signature-latte', 'Espresso creamy dengan brown sugar dan aroma roasted nut.', 32000, 'Coffee', null, array['best seller','coffee'], 1),
('Gold Cream Cappuccino', 'gold-cream-cappuccino', 'Cappuccino lembut dengan foam tebal dan sentuhan caramel.', 34000, 'Coffee', null, array['premium'], 2),
('Teal Mojito Sparkle', 'teal-mojito-sparkle', 'Mocktail segar mint lime dengan warna teal khas AMINO.', 30000, 'Mocktail', null, array['fresh'], 3),
('Smoked Beef Rice Bowl', 'smoked-beef-rice-bowl', 'Rice bowl smoked beef, saus brown butter, dan sayur segar.', 52000, 'Main Course', null, array['favorite'], 4),
('Creamy Mushroom Pasta', 'creamy-mushroom-pasta', 'Pasta saus cream mushroom dengan parmesan.', 58000, 'Main Course', null, array['chef choice'], 5),
('Amino Choco Lava', 'amino-choco-lava', 'Dessert cokelat hangat dengan vanilla cream.', 39000, 'Dessert', null, array['sweet'], 6)
on conflict (slug) do nothing;

insert into public.gallery_images (title, image_url, category, sort_order) values
('AMINO premium ambience', 'https://images.unsplash.com/photo-1554118811-1e0d58224f24', 'cafe', 1),
('Coffee bar', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085', 'coffee', 2),
('Comfort dining', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4', 'dining', 3);

insert into public.cafe_settings (key, value) values
('contact', '{"phone":"+62 812-0000-0000","email":"aminoresto@gmail.com","address":"Isi alamat AMINO di admin"}'),
('hours', '{"monday":"10:00-22:00","tuesday":"10:00-22:00","wednesday":"10:00-22:00","thursday":"10:00-22:00","friday":"10:00-23:00","saturday":"09:00-23:00","sunday":"09:00-22:00"}'),
('theme', '{"coffee":"#21140d","cream":"#fff1d2","gold":"#d9a441","teal":"#1f8f85"}')
on conflict (key) do update set value = excluded.value;

-- Setelah membuat user aminoresto@gmail.com di Supabase Auth, jalankan:
-- update public.profiles set role = 'admin' where email = 'aminoresto@gmail.com';
