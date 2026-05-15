# AMINO Resto & Café

Website fullstack AMINO Resto & Café berbasis Next.js App Router, TypeScript, Tailwind CSS, Supabase Auth/Database/Storage/Realtime, Zustand cart, Zod + React Hook Form, dan deployment-ready untuk Vercel.

## Fitur Customer

- Login/register email dan Google OAuth.
- Menu dinamis dari tabel `menu_items` Supabase, bukan hardcode frontend.
- Tambah menu ke cart dengan Zustand.
- Checkout dengan nama, WhatsApp, alamat, catatan, dan lokasi realtime browser.
- Pantau status order realtime dari Supabase Realtime.
- Booking table.
- Kirim review/rating.
- Gallery, about, contact, dan desain responsive premium dark coffee, cream, gold, brown, teal.

## Fitur Admin

- Proteksi admin via tabel `profiles.role = 'admin'`.
- Dashboard ringkasan data.
- Kelola menu: tambah menu, hapus menu, lihat stok/harga/kategori; upload foto melalui Supabase Storage dan simpan URL public.
- Lihat order realtime, update status order, buka invoice, lihat lokasi customer di Google Maps.
- Lihat user login dan status online.
- Kelola booking, review, gallery, dan setting café.
- Tidak ada password admin yang di-hardcode.
- `SUPABASE_SERVICE_ROLE_KEY` hanya digunakan di server route/admin client.

## Setup Lokal

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Isi `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://embcudmcwrlazvuenayv.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_OabYUWwhjjcbkjHSmAfRQQ_CJsLoIf
SUPABASE_SERVICE_ROLE_KEY=replace_with_server_only_service_role_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
WHATSAPP_API_URL=
WHATSAPP_API_TOKEN=
SMTP_WEBHOOK_URL=
ADMIN_EMAIL=aminoresto@gmail.com
```

## Setup Supabase

1. Buka SQL Editor Supabase.
2. Jalankan file berikut berurutan:
   - `supabase/schema.sql`
   - `supabase/policies.sql`
   - `supabase/storage.sql`
   - `supabase/seed.sql`
3. Aktifkan Realtime untuk tabel `orders`, `bookings`, dan `profiles` jika belum aktif otomatis.
4. Upload gambar menu ke bucket `menu-images` dan gallery ke bucket `gallery`.
5. Gunakan public URL gambar sebagai `image_url`.

## Membuat Admin

1. Buat user manual di Supabase Auth dengan email `aminoresto@gmail.com`.
2. Tentukan password hanya di Supabase Dashboard, jangan masukkan ke repository.
3. Jalankan SQL:

```sql
update public.profiles set role = 'admin' where email = 'aminoresto@gmail.com';
```

## Google OAuth

1. Di Google Cloud Console, buat OAuth Client Web.
2. Tambahkan redirect URL Supabase: `https://<project-ref>.supabase.co/auth/v1/callback`.
3. Di Supabase Dashboard → Authentication → Providers → Google, isi Client ID dan Client Secret.
4. Di Vercel, set `NEXT_PUBLIC_SITE_URL` ke domain production.

## Notifikasi

Route tersedia:

- `POST /api/notify/order` untuk trigger notifikasi order baru.
- `POST /api/notify/email` untuk webhook email/SMTP eksternal.
- `POST /api/notify/telegram` untuk Telegram Bot API.
- `POST /api/notify/whatsapp` untuk provider WhatsApp API eksternal.

Jika env notifikasi kosong, route akan mengembalikan `skipped` agar checkout tidak gagal.

## Deploy Vercel

1. Push repository ke GitHub.
2. Import project di Vercel.
3. Tambahkan seluruh environment variables dari `.env.local.example`.
4. Jalankan build command default: `npm run build`.
5. Pastikan domain production ditambahkan ke Supabase Auth URL configuration.

## Script

```bash
npm run lint
npm run build
```

## Catatan Logo

Aplikasi tidak menyimpan file logo binary di repository. Header akan mencoba memakai `public/images/amino-logo.svg` jika file tersebut tersedia; jika tidak tersedia, UI otomatis menampilkan fallback text logo “AMINO Resto & Café” sehingga build tetap berjalan tanpa aset binary.

Setelah PR ini merge, upload logo resmi secara manual ke `public/images/amino-logo.png` bila dibutuhkan untuk aset produksi, atau tambahkan versi SVG di `public/images/amino-logo.svg` agar langsung dipakai header tanpa mengubah kode.
