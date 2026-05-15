"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Order, OrderStatus } from "@/types/database";

type OrderPayload = { new: Order };

export function RealtimeOrder({ initialOrder }: { initialOrder: Order }) {
  const [order, setOrder] = useState(initialOrder);
  useEffect(() => {
    const supabase = createClient();
    const channel = supabase.channel(`order-${initialOrder.id}`).on("postgres_changes", { event: "UPDATE", schema: "public", table: "orders", filter: `id=eq.${initialOrder.id}` }, (payload: OrderPayload) => setOrder(payload.new as Order)).subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [initialOrder.id]);
  const steps: OrderStatus[] = ["pending", "confirmed", "preparing", "ready", "delivering", "completed"];
  const active = steps.indexOf(order.status);
  return <div className="premium-card rounded-[2rem] p-6"><p className="text-[#fff1d2cc]">Order #{order.id.slice(0, 8)}</p><h2 className="text-3xl font-black text-[#d9a441]">{order.status.toUpperCase()}</h2><div className="mt-6 grid gap-3 md:grid-cols-6">{steps.map((step, i) => <div key={step} className={`rounded-2xl p-3 text-center text-sm ${i <= active ? "bg-[#d9a441] text-[#21140d]" : "bg-white/10 text-[#fff1d2aa]"}`}>{step}</div>)}</div></div>;
}
