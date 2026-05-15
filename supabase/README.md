# Supabase AMINO Resto & Café

1. Buat project Supabase, lalu jalankan `schema.sql`, `policies.sql`, `storage.sql`, dan `seed.sql` lewat SQL Editor.
2. Aktifkan Auth Email/Password dan Google OAuth.
3. Buat user admin manual dengan email `aminoresto@gmail.com`; jangan simpan password di kode.
4. Set role admin: `update public.profiles set role = 'admin' where email = 'aminoresto@gmail.com';`.
5. Bucket `menu-images` dan `gallery` bersifat public; upload dari admin dan gunakan URL publik di tabel.
6. Realtime aktif untuk `orders`, `bookings`, dan `profiles` melalui publication Supabase.
