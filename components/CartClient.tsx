"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatRupiah } from "@/lib/utils";
import type { CartLine } from "@/types/database";

export function CartClient() {
  const { items, updateQuantity, removeItem, total } = useCartStore();
  if (!items.length) return <div className="premium-card rounded-[2rem] p-8 text-center"><p className="mb-5 text-[#fff1d2cc]">Cart masih kosong.</p><Link className="btn-gold inline-block" href="/menu">Pilih Menu</Link></div>;
  return <div className="premium-card rounded-[2rem] p-6"><div className="space-y-4">{items.map((item: CartLine) => <div key={item.id} className="flex flex-col justify-between gap-4 border-b border-[#d9a44122] pb-4 md:flex-row md:items-center"><div><h3 className="text-xl font-bold text-[#fff1d2]">{item.name}</h3><p className="text-[#d9a441]">{formatRupiah(item.price)}</p></div><div className="flex items-center gap-3"><button className="btn-outline px-3 py-2" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={16}/></button><span>{item.quantity}</span><button className="btn-outline px-3 py-2" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={16}/></button><button className="btn-outline px-3 py-2" onClick={() => removeItem(item.id)}><Trash2 size={16}/></button></div></div>)}</div><div className="mt-6 flex items-center justify-between"><p className="text-2xl font-black">Total {formatRupiah(total())}</p><Link href="/checkout" className="btn-gold">Checkout</Link></div></div>;
}
