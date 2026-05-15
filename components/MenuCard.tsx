"use client";

import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "@/store/cart";
import type { MenuItem } from "@/types/database";
import { formatRupiah } from "@/lib/utils";

export function MenuCard({ item }: { item: MenuItem }) {
  const addItem = useCartStore((state: { addItem: (item: MenuItem) => void }) => state.addItem);
  return (
    <article className="premium-card overflow-hidden rounded-[2rem]">
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-[#2b1a10]">
        {item.image_url ? (
          <Image src={item.image_url} alt={item.name} fill className="object-cover" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#d9a44133,transparent_58%),linear-gradient(135deg,#3a2416,#140d09)] px-6 text-center">
            <span className="rounded-full border border-[#d9a44166] px-4 py-2 text-xs font-black uppercase tracking-[.24em] text-[#f6d681]">AMINO</span>
            <span className="mt-3 text-sm font-semibold text-[#fff1d2cc]">Foto menu dikelola dari Supabase Storage</span>
          </div>
        )}
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div><p className="text-xs uppercase tracking-[.2em] text-[#1f8f85]">{item.category}</p><h3 className="text-2xl font-black text-[#fff1d2]">{item.name}</h3></div>
          <p className="font-black text-[#d9a441]">{formatRupiah(item.price)}</p>
        </div>
        <p className="min-h-12 text-sm text-[#fff1d2cc]">{item.description}</p>
        <div className="flex flex-wrap gap-2">
          {item.labels?.map((label) => <span key={label} className="rounded-full bg-[#d9a44122] px-3 py-1 text-xs text-[#f6d681]">{label}</span>)}
          {!item.is_available ? <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs text-red-200">Stok habis</span> : null}
        </div>
        <button disabled={!item.is_available} onClick={() => { addItem(item); toast.success(`${item.name} masuk cart`); }} className="btn-gold flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-50">
          <ShoppingCart size={18} /> Tambah ke Cart
        </button>
      </div>
    </article>
  );
}
