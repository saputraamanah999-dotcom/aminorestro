import { notFound } from "next/navigation";
import { RealtimeOrder } from "@/components/RealtimeOrder";
import { Section } from "@/components/Section";
import { createClient } from "@/lib/supabase/server";
import type { Order, OrderItem } from "@/types/database";
import { formatRupiah } from "@/lib/utils";

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: order } = await supabase.from("orders").select("*").eq("id", id).single();
  if (!order) notFound();

  const currentOrder = order as Order;
  const { data: items } = await supabase.from("order_items").select("*").eq("order_id", id);
  const orderItems = (items ?? []) as OrderItem[];

  return (
    <Section eyebrow="realtime order" title="Status Pesanan">
      <RealtimeOrder initialOrder={currentOrder} />
      <div className="premium-card mt-6 rounded-[2rem] p-6">
        <h2 className="mb-4 text-2xl font-black">Invoice</h2>
        {orderItems.map((item) => (
          <p key={item.id} className="flex justify-between border-b border-[#d9a44122] py-2">
            <span>{item.quantity}× {item.name}</span>
            <span>{formatRupiah(item.price * item.quantity)}</span>
          </p>
        ))}
        <p className="mt-4 text-right text-2xl font-black text-[#d9a441]">{formatRupiah(currentOrder.total)}</p>
      </div>
    </Section>
  );
}
export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; const supabase = await createClient(); const { data: order } = await supabase.from("orders").select("*").eq("id", id).single(); if (!order) notFound(); const { data: items = [] } = await supabase.from("order_items").select("*").eq("order_id", id); return <Section eyebrow="realtime order" title="Status Pesanan"><RealtimeOrder initialOrder={order as Order} /><div className="premium-card mt-6 rounded-[2rem] p-6"><h2 className="mb-4 text-2xl font-black">Invoice</h2>{(items as OrderItem[]).map((item) => <p key={item.id} className="flex justify-between border-b border-[#d9a44122] py-2"><span>{item.quantity}× {item.name}</span><span>{formatRupiah(item.price * item.quantity)}</span></p>)}<p className="mt-4 text-right text-2xl font-black text-[#d9a441]">{formatRupiah((order as Order).total)}</p></div></Section>; }
