import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const { orderId } = await request.json();
  if (!orderId) return NextResponse.json({ error: "orderId is required" }, { status: 400 });
  const supabase = createAdminClient();
  const { data: order, error } = await supabase.from("orders").select("*, order_items(*)").eq("id", orderId).single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const message = `Order baru AMINO #${String(order.id).slice(0, 8)} dari ${order.customer_name}, total ${order.total}`;
  await Promise.allSettled([
    fetch(new URL("/api/notify/telegram", request.url), { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ message }) }),
    fetch(new URL("/api/notify/whatsapp", request.url), { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ message, phone: order.customer_phone }) }),
    fetch(new URL("/api/notify/email", request.url), { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ subject: "Order baru AMINO", message }) })
  ]);
  return NextResponse.json({ ok: true, order });
}
