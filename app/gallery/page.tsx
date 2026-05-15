import Image from "next/image";
import { Section } from "@/components/Section";
import { createClient } from "@/lib/supabase/server";
import type { GalleryImage } from "@/types/database";

export default async function GalleryPage() {
  const supabase = await createClient();
  const { data: gallery } = await supabase
    .from("gallery_images")
    .select("*")
    .eq("is_published", true)
    .order("sort_order");
  const galleryImages = (gallery ?? []) as GalleryImage[];

  return (
    <Section eyebrow="visual story" title="Gallery AMINO">
      <div className="grid gap-5 md:grid-cols-3">
        {galleryImages.map((img) => (
          <figure key={img.id} className="premium-card overflow-hidden rounded-[2rem]">
            <div className="relative h-72">
              <Image src={img.image_url} alt={img.title} fill className="object-cover" />
            </div>
            <figcaption className="p-4 font-bold">{img.title}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
export default async function GalleryPage() { const supabase = await createClient(); const { data = [] } = await supabase.from("gallery_images").select("*").eq("is_published", true).order("sort_order"); return <Section eyebrow="visual story" title="Gallery AMINO"><div className="grid gap-5 md:grid-cols-3">{(data as GalleryImage[]).map((img) => <figure key={img.id} className="premium-card overflow-hidden rounded-[2rem]"><div className="relative h-72"><Image src={img.image_url} alt={img.title} fill className="object-cover" /></div><figcaption className="p-4 font-bold">{img.title}</figcaption></figure>)}</div></Section>; }
