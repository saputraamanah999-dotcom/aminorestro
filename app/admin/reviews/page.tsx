import { DeleteButton } from "@/components/AdminActions";
import { createClient } from "@/lib/supabase/server";
import type { Review } from "@/types/database";

export default async function AdminReviewsPage() {
  const supabase = await createClient();
  const { data: reviews } = await supabase.from("reviews").select("*").order("created_at", { ascending: false });
  const reviewItems = (reviews ?? []) as Review[];

  return (
    <div>
      <h1 className="mb-4 text-4xl font-black">Moderasi Review</h1>
      <div className="premium-card overflow-auto rounded-3xl">
        <table className="admin-table">
          <thead><tr><th>Nama</th><th>Rating</th><th>Komentar</th><th>Balasan</th><th>Aksi</th></tr></thead>
          <tbody>
            {reviewItems.map((review) => (
              <tr key={review.id}>
                <td>{review.name}</td>
                <td>{review.rating}</td>
                <td>{review.comment}</td>
                <td>{review.admin_reply || "Belum dibalas"}</td>
                <td><DeleteButton table="reviews" id={review.id} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default async function AdminReviewsPage() { const supabase = await createClient(); const { data = [] } = await supabase.from("reviews").select("*").order("created_at", { ascending: false }); return <div><h1 className="mb-4 text-4xl font-black">Moderasi Review</h1><div className="premium-card overflow-auto rounded-3xl"><table className="admin-table"><thead><tr><th>Nama</th><th>Rating</th><th>Komentar</th><th>Balasan</th><th>Aksi</th></tr></thead><tbody>{(data as Review[]).map((r) => <tr key={r.id}><td>{r.name}</td><td>{r.rating}</td><td>{r.comment}</td><td>{r.admin_reply || "Belum dibalas"}</td><td><DeleteButton table="reviews" id={r.id}/></td></tr>)}</tbody></table></div></div>; }
