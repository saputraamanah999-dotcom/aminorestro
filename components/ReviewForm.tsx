"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

const schema = z.object({ name: z.string().min(2), rating: z.coerce.number().min(1).max(5), comment: z.string().min(10) });
type Values = z.infer<typeof schema>;
export function ReviewForm() {
  const { register, reset, handleSubmit } = useForm<Values>({ resolver: zodResolver(schema) });
  async function onSubmit(values: Values) { const supabase = createClient(); const { data: { user } } = await supabase.auth.getUser(); const { error } = await supabase.from("reviews").insert({ ...values, user_id: user?.id }); if (error) return toast.error(error.message); toast.success("Review masuk dan menunggu publikasi"); reset(); }
  return <form onSubmit={handleSubmit(onSubmit)} className="premium-card space-y-4 rounded-[2rem] p-6"><input className="field" placeholder="Nama" {...register("name")} /><select className="field" {...register("rating")}><option value="5">5 - Excellent</option><option value="4">4 - Good</option><option value="3">3 - Okay</option><option value="2">2</option><option value="1">1</option></select><textarea className="field min-h-28" placeholder="Ceritakan pengalaman Anda" {...register("comment")} /><button className="btn-gold w-full">Kirim Review</button></form>;
}
