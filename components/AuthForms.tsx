"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

const authSchema = z.object({ email: z.string().email(), password: z.string().min(6), fullName: z.string().optional() });
type AuthValues = z.infer<typeof authSchema>;

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<AuthValues>({ resolver: zodResolver(authSchema) });
  async function onSubmit(values: AuthValues) {
    setLoading(true);
    const supabase = createClient();
    const result = mode === "login"
      ? await supabase.auth.signInWithPassword({ email: values.email, password: values.password })
      : await supabase.auth.signUp({ email: values.email, password: values.password, options: { data: { full_name: values.fullName } } });
    setLoading(false);
    if (result.error) return toast.error(result.error.message);
    toast.success(mode === "login" ? "Login berhasil" : "Registrasi berhasil, cek email jika konfirmasi aktif");
    router.push("/menu");
    router.refresh();
  }
  async function loginGoogle() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${location.origin}/menu` } });
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="premium-card mx-auto max-w-md space-y-4 rounded-[2rem] p-6">
      {mode === "register" ? <input className="field" placeholder="Nama lengkap" {...register("fullName")} /> : null}
      <input className="field" placeholder="Email" {...register("email")} />
      {errors.email ? <p className="text-sm text-red-200">{errors.email.message}</p> : null}
      <input className="field" placeholder="Password" type="password" {...register("password")} />
      {errors.password ? <p className="text-sm text-red-200">{errors.password.message}</p> : null}
      <button disabled={loading} className="btn-gold w-full" type="submit">{loading ? "Memproses..." : mode === "login" ? "Login" : "Daftar"}</button>
      <button type="button" onClick={loginGoogle} className="btn-outline w-full">Lanjutkan dengan Google</button>
    </form>
  );
}
