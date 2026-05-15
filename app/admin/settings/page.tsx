import { createClient } from "@/lib/supabase/server";
import type { CafeSetting } from "@/types/database";

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  const { data: settings } = await supabase.from("cafe_settings").select("*").order("key");
  const cafeSettings = (settings ?? []) as CafeSetting[];

  return (
    <div>
      <h1 className="mb-4 text-4xl font-black">Setting Café</h1>
      <div className="premium-card rounded-3xl p-6">
        <p className="mb-4 text-[#fff1d2cc]">Ubah jam buka, alamat, WhatsApp, banner, dan pengaturan notifikasi melalui rows cafe_settings Supabase.</p>
        <pre className="overflow-auto rounded-2xl bg-black/30 p-4 text-sm">{JSON.stringify(cafeSettings, null, 2)}</pre>
      </div>
    </div>
  );
}
export default async function AdminSettingsPage() { const supabase = await createClient(); const { data = [] } = await supabase.from("cafe_settings").select("*").order("key"); return <div><h1 className="mb-4 text-4xl font-black">Setting Café</h1><div className="premium-card rounded-3xl p-6"><p className="mb-4 text-[#fff1d2cc]">Ubah jam buka, alamat, WhatsApp, banner, dan pengaturan notifikasi melalui rows cafe_settings Supabase.</p><pre className="overflow-auto rounded-2xl bg-black/30 p-4 text-sm">{JSON.stringify(data as CafeSetting[], null, 2)}</pre></div></div>; }
