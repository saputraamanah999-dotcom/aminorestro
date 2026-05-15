import Link from "next/link";
import { Coffee, MapPin, Sparkles } from "lucide-react";
import { Section } from "@/components/Section";
import { MenuCard } from "@/components/MenuCard";
import { createClient } from "@/lib/supabase/server";
import type { MenuItem } from "@/types/database";

export default async function Home() {
  const supabase = await createClient();
  const { data: menu } = await supabase
    .from("menu_items")
    .select("*")
    .eq("is_available", true)
    .order("sort_order")
    .limit(3);
  const menuItems = (menu ?? []) as MenuItem[];

  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-20 md:grid-cols-[1.1fr_.9fr] md:items-center">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[.34em] text-[#1f8f85]">Premium coffee • resto • café</p>
          <h1 className="text-5xl font-black leading-tight text-[#fff1d2] md:text-7xl">AMINO Resto & Café untuk dine-in, delivery, dan momen hangat.</h1>
          <p className="mt-5 max-w-2xl text-lg text-[#fff1d2cc]">Pesan menu dari Supabase, checkout dengan lokasi realtime, pantau status order realtime, booking table, dan beri review.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn-gold" href="/menu">Lihat Menu</Link>
            <Link className="btn-outline" href="/booking">Booking Table</Link>
          </div>
        </div>
        <div className="premium-card rounded-[2.5rem] p-8">
          <Coffee className="mb-6 text-[#d9a441]" size={64} />
          <h2 className="text-3xl font-black">Dark coffee, cream, gold, brown, teal.</h2>
          <div className="mt-8 grid gap-4">
            <p className="flex gap-3"><Sparkles className="text-[#d9a441]" /> Admin dashboard lengkap.</p>
            <p className="flex gap-3"><MapPin className="text-[#1f8f85]" /> Customer location tracking.</p>
          </div>
        </div>
      </section>
      <Section eyebrow="best picks" title="Menu favorit hari ini">
        {menuItems.length ? (
          <div className="grid gap-6 md:grid-cols-3">
            {menuItems.map((item) => <MenuCard key={item.id} item={item} />)}
          </div>
        ) : (
          <p className="premium-card rounded-3xl p-6 text-[#fff1d2cc]">Menu akan tampil otomatis setelah admin menambahkan data di Supabase.</p>
        )}
      </Section>
    </main>
  );
}
