import { StatusSelect } from "@/components/AdminActions";
import { createClient } from "@/lib/supabase/server";
import type { Booking } from "@/types/database";

export default async function AdminBookingsPage() {
  const supabase = await createClient();
  const { data: bookings } = await supabase.from("bookings").select("*").order("booking_at");
  const bookingItems = (bookings ?? []) as Booking[];

  return (
    <div>
      <h1 className="mb-4 text-4xl font-black">Kelola Booking</h1>
      <div className="premium-card overflow-auto rounded-3xl">
        <table className="admin-table">
          <thead><tr><th>Nama</th><th>Tamu</th><th>Waktu</th><th>Status</th><th>Catatan</th></tr></thead>
          <tbody>
            {bookingItems.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.name}<br />{booking.phone}</td>
                <td>{booking.guests}</td>
                <td>{new Date(booking.booking_at).toLocaleString("id-ID")}</td>
                <td><StatusSelect table="bookings" id={booking.id} value={booking.status} options={["pending", "confirmed", "seated", "completed", "cancelled"]} /></td>
                <td>{booking.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
