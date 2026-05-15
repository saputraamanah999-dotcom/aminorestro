import { DeleteButton } from "@/components/AdminActions";
import { createClient } from "@/lib/supabase/server";
import type { MenuItem } from "@/types/database";
import { formatRupiah } from "@/lib/utils";

export default async function AdminMenuPage() {
  async function addMenu(formData: FormData) {
    "use server";
    const supabase = await createClient();
    const name = String(formData.get("name") || "");
    await supabase.from("menu_items").insert({
      name,
      slug: name.toLowerCase().replaceAll(" ", "-"),
      description: String(formData.get("description") || "Menu premium AMINO"),
      price: Number(formData.get("price") || 0),
      category: String(formData.get("category") || "Signature"),
      image_url: String(formData.get("image_url") || "") || null,
      labels: ["admin-added"]
    });
  }

  const supabase = await createClient();
  const { data: menu } = await supabase.from("menu_items").select("*").order("sort_order");
  const menuItems = (menu ?? []) as MenuItem[];

  return (
    <div>
      <h1 className="mb-4 text-4xl font-black">CRUD Menu</h1>
      <form action={addMenu} className="premium-card mb-6 grid gap-3 rounded-3xl p-5 md:grid-cols-3">
        <input className="field" name="name" required placeholder="Nama menu" />
        <input className="field" name="price" type="number" required placeholder="Harga" />
        <input className="field" name="category" placeholder="Kategori" />
        <input className="field" name="description" placeholder="Deskripsi" />
        <input className="field" name="image_url" placeholder="URL foto Supabase Storage" />
        <button className="btn-gold">Tambah Menu</button>
      </form>
      <div className="premium-card overflow-auto rounded-3xl">
        <table className="admin-table">
          <thead><tr><th>Nama</th><th>Kategori</th><th>Harga</th><th>Stok</th><th>Aksi</th></tr></thead>
          <tbody>
            {menuItems.map((menuItem) => (
              <tr key={menuItem.id}>
                <td>{menuItem.name}</td>
                <td>{menuItem.category}</td>
                <td>{formatRupiah(menuItem.price)}</td>
                <td>{menuItem.is_available ? "Ada" : "Habis"}</td>
                <td><DeleteButton table="menu_items" id={menuItem.id} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default async function AdminMenuPage() { async function addMenu(formData: FormData) { "use server"; const supabase = await createClient(); const name = String(formData.get("name") || ""); await supabase.from("menu_items").insert({ name, slug: name.toLowerCase().replaceAll(" ", "-"), description: String(formData.get("description") || "Menu premium AMINO"), price: Number(formData.get("price") || 0), category: String(formData.get("category") || "Signature"), image_url: String(formData.get("image_url") || "") || null, labels: ["admin-added"] }); } const supabase = await createClient(); const { data = [] } = await supabase.from("menu_items").select("*").order("sort_order"); return <div><h1 className="mb-4 text-4xl font-black">CRUD Menu</h1><form action={addMenu} className="premium-card mb-6 grid gap-3 rounded-3xl p-5 md:grid-cols-3"><input className="field" name="name" required placeholder="Nama menu"/><input className="field" name="price" type="number" required placeholder="Harga"/><input className="field" name="category" placeholder="Kategori"/><input className="field" name="description" placeholder="Deskripsi"/><input className="field" name="image_url" placeholder="URL foto Supabase Storage"/><button className="btn-gold">Tambah Menu</button></form><div className="premium-card overflow-auto rounded-3xl"><table className="admin-table"><thead><tr><th>Nama</th><th>Kategori</th><th>Harga</th><th>Stok</th><th>Aksi</th></tr></thead><tbody>{(data as MenuItem[]).map((m) => <tr key={m.id}><td>{m.name}</td><td>{m.category}</td><td>{formatRupiah(m.price)}</td><td>{m.is_available ? "Ada" : "Habis"}</td><td><DeleteButton table="menu_items" id={m.id}/></td></tr>)}</tbody></table></div></div>; }
