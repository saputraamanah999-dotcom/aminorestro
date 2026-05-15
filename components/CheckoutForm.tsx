"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { useCartStore } from "@/store/cart";
import type { CartLine } from "@/types/database";

const schema = z.object({ name: z.string().min(2), phone: z.string().min(8), email: z.string().email().optional().or(z.literal("")), address: z.string().min(8), notes: z.string().optional() });
type Values = z.infer<typeof schema>;

export function CheckoutForm() {
  const router = useRouter();
  const [locating, setLocating] = useState(false);
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const { items, total, clear } = useCartStore();
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema) });
  function getLocation() {
    setLocating(true);
    navigator.geolocation.getCurrentPosition((pos) => { setCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }); setLocating(false); toast.success("Lokasi realtime tersimpan"); }, () => { setLocating(false); toast.error("Izin lokasi ditolak"); });
  }
  async function onSubmit(values: Values) {
    if (!items.length) return toast.error("Cart masih kosong");
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    const { data, error } = await supabase.from("orders").insert({ user_id: user?.id, customer_name: values.name, customer_phone: values.phone, customer_email: values.email || null, address: values.address, notes: values.notes || null, total: total(), latitude: coords?.latitude, longitude: coords?.longitude }).select("id").single();
    if (error || !data) return toast.error(error?.message || "Gagal checkout");
    const { error: itemError } = await supabase.from("order_items").insert(items.map((item: CartLine) => ({ order_id: data.id, menu_item_id: item.id, name: item.name, price: item.price, quantity: item.quantity })));
    if (itemError) return toast.error(itemError.message);
    await fetch("/api/notify/order", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ orderId: data.id }) });
    clear();
    toast.success("Order dibuat");
    router.push(`/orders/${data.id}`);
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="premium-card space-y-4 rounded-[2rem] p-6">
      <input className="field" placeholder="Nama" {...register("name")} />{errors.name && <p className="text-sm text-red-200">{errors.name.message}</p>}
      <input className="field" placeholder="WhatsApp" {...register("phone")} />
      <input className="field" placeholder="Email opsional" {...register("email")} />
      <textarea className="field min-h-28" placeholder="Alamat lengkap" {...register("address")} />
      <textarea className="field" placeholder="Catatan pesanan" {...register("notes")} />
      <button type="button" onClick={getLocation} className="btn-outline w-full">{locating ? "Mengambil lokasi..." : coords ? "Lokasi tersimpan ✓" : "Kirim lokasi realtime"}</button>
      <button className="btn-gold w-full" type="submit">Checkout Sekarang</button>
    </form>
  );
}
