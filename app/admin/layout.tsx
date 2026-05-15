import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/supabase/server";

const links = [["Dashboard", "/admin"], ["Menu", "/admin/menu"], ["Orders", "/admin/orders"], ["Users", "/admin/users"], ["Bookings", "/admin/bookings"], ["Reviews", "/admin/reviews"], ["Gallery", "/admin/gallery"], ["Settings", "/admin/settings"]];
export default async function AdminLayout({ children }: { children: React.ReactNode }) { const profile = await getCurrentProfile(); if (!profile || profile.role !== "admin") redirect("/auth/login"); return <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:grid-cols-[240px_1fr]"><aside className="premium-card h-fit rounded-[2rem] p-4"><h2 className="mb-4 text-xl font-black text-[#d9a441]">AMINO Admin</h2><nav className="grid gap-2">{links.map(([label, href]) => <Link className="rounded-2xl px-4 py-3 hover:bg-white/10" href={href} key={href}>{label}</Link>)}</nav></aside><section>{children}</section></main>; }
