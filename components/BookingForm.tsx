"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

const schema = z.object({ name: z.string().min(2), phone: z.string().min(8), guests: z.coerce.number().min(1).max(30), booking_at: z.string().min(10), notes: z.string().optional() });
type Values = z.infer<typeof schema>;
export function BookingForm() {
  const { register, reset, handleSubmit } = useForm<Values>({ resolver: zodResolver(schema) });
  async function onSubmit(values: Values) { const supabase = createClient(); const { data: { user } } = await supabase.auth.getUser(); const { error } = await supabase.from("bookings").insert({ ...values, user_id: user?.id }); if (error) return toast.error(error.message); toast.success("Booking terkirim"); reset(); }
  return <form onSubmit={handleSubmit(onSubmit)} className="premium-card grid gap-4 rounded-[2rem] p-6 md:grid-cols-2"><input className="field" placeholder="Nama" {...register("name")} /><input className="field" placeholder="WhatsApp" {...register("phone")} /><input className="field" type="number" placeholder="Jumlah tamu" {...register("guests")} /><input className="field" type="datetime-local" {...register("booking_at")} /><textarea className="field md:col-span-2" placeholder="Request meja / acara" {...register("notes")} /><button className="btn-gold md:col-span-2">Booking Table</button></form>;
}
