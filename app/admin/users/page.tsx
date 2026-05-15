import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/types/database";

export default async function AdminUsersPage() {
  const supabase = await createClient();
  const { data: profiles } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
  const profileItems = (profiles ?? []) as Profile[];

  return (
    <div>
      <h1 className="mb-4 text-4xl font-black">User Login & Online</h1>
      <div className="premium-card overflow-auto rounded-3xl">
        <table className="admin-table">
          <thead><tr><th>Nama</th><th>Email</th><th>Role</th><th>Online</th><th>Last Seen</th></tr></thead>
          <tbody>
            {profileItems.map((profile) => (
              <tr key={profile.id}>
                <td>{profile.full_name || "-"}</td>
                <td>{profile.email}</td>
                <td>{profile.role}</td>
                <td>{profile.is_online ? "Online" : "Offline"}</td>
                <td>{profile.last_seen_at || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
