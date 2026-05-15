"use client";

import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

export function StatusSelect({ table, id, value, options }: { table: string; id: string; value: string; options: string[] }) {
  async function update(status: string) { const { error } = await createClient().from(table).update({ status }).eq("id", id); if (error) toast.error(error.message); else toast.success("Status diperbarui"); }
  return <select className="field max-w-48" defaultValue={value} onChange={(e: { target: { value: string } }) => update(e.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select>;
}

export function DeleteButton({ table, id }: { table: string; id: string }) {
  async function remove() { if (!confirm("Hapus data ini?")) return; const { error } = await createClient().from(table).delete().eq("id", id); if (error) toast.error(error.message); else { toast.success("Data dihapus"); location.reload(); } }
  return <button onClick={remove} className="btn-outline px-3 py-2">Hapus</button>;
}
