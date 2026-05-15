import { DeleteButton } from "@/components/AdminActions";
import { createClient } from "@/lib/supabase/server";
import type { GalleryImage } from "@/types/database";

export default async function AdminGalleryPage() {
  async function addGallery(formData: FormData) {
    "use server";
    const supabase = await createClient();
    await supabase.from("gallery_images").insert({
      title: String(formData.get("title") || ""),
      image_url: String(formData.get("image_url") || ""),
      category: String(formData.get("category") || "cafe")
    });
  }

  const supabase = await createClient();
  const { data: gallery } = await supabase.from("gallery_images").select("*").order("sort_order");
  const galleryImages = (gallery ?? []) as GalleryImage[];

  return (
    <div>
      <h1 className="mb-4 text-4xl font-black">Kelola Gallery</h1>
      <form action={addGallery} className="premium-card mb-6 grid gap-3 rounded-3xl p-5 md:grid-cols-3">
        <input name="title" required className="field" placeholder="Judul" />
        <input name="image_url" required className="field" placeholder="URL Storage" />
        <input name="category" className="field" placeholder="Kategori" />
        <button className="btn-gold">Simpan Gallery</button>
      </form>
      <div className="premium-card overflow-auto rounded-3xl">
        <table className="admin-table">
          <thead><tr><th>Judul</th><th>Kategori</th><th>Publish</th><th>Aksi</th></tr></thead>
          <tbody>
            {galleryImages.map((image) => (
              <tr key={image.id}>
                <td>{image.title}</td>
                <td>{image.category}</td>
                <td>{image.is_published ? "Ya" : "Tidak"}</td>
                <td><DeleteButton table="gallery_images" id={image.id} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
