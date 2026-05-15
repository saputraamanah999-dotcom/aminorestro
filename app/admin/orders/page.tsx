import { StatusSelect } from "@/components/AdminActions";
import { createClient } from "@/lib/supabase/server";
import type { Order } from "@/types/database";
import { formatRupiah } from "@/lib/utils";

export default async function AdminOrdersPage() {
  const supabase = await createClient();
  const { data: orders } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
  const orderItems = (orders ?? []) as Order[];

  return (
    <div>
      <h1 className="mb-4 text-4xl font-black">Order Realtime</h1>
      <div className="premium-card overflow-auto rounded-3xl">
        <table className="admin-table">
          <thead><tr><th>Customer</th><th>Total</th><th>Status</th><th>Lokasi</th><th>Invoice</th></tr></thead>
          <tbody>
            {orderItems.map((order) => (
              <tr key={order.id}>
                <td>{order.customer_name}<br />{order.customer_phone}</td>
                <td>{formatRupiah(order.total)}</td>
                <td><StatusSelect table="orders" id={order.id} value={order.status} options={["pending", "confirmed", "preparing", "ready", "delivering", "completed", "cancelled"]} /></td>
                <td>{order.latitude && order.longitude ? <a className="text-[#d9a441]" href={`https://maps.google.com/?q=${order.latitude},${order.longitude}`}>Maps</a> : "-"}</td>
                <td><a className="btn-outline inline-block px-3 py-2" href={`/orders/${order.id}`}>Cetak/Lihat</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default async function AdminOrdersPage() { const supabase = await createClient(); const { data = [] } = await supabase.from("orders").select("*").order("created_at", { ascending: false }); return <div><h1 className="mb-4 text-4xl font-black">Order Realtime</h1><div className="premium-card overflow-auto rounded-3xl"><table className="admin-table"><thead><tr><th>Customer</th><th>Total</th><th>Status</th><th>Lokasi</th><th>Invoice</th></tr></thead><tbody>{(data as Order[]).map((o) => <tr key={o.id}><td>{o.customer_name}<br/>{o.customer_phone}</td><td>{formatRupiah(o.total)}</td><td><StatusSelect table="orders" id={o.id} value={o.status} options={["pending","confirmed","preparing","ready","delivering","completed","cancelled"]}/></td><td>{o.latitude && o.longitude ? <a className="text-[#d9a441]" href={`https://maps.google.com/?q=${o.latitude},${o.longitude}`}>Maps</a> : "-"}</td><td><a className="btn-outline inline-block px-3 py-2" href={`/orders/${o.id}`}>Cetak/Lihat</a></td></tr>)}</tbody></table></div></div>; }
