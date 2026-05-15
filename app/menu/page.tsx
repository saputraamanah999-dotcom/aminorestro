import { Section } from "@/components/Section";
import { MenuCard } from "@/components/MenuCard";
import { createClient } from "@/lib/supabase/server";
import type { MenuItem } from "@/types/database";

export default async function MenuPage() {
  const supabase = await createClient();
  const { data: menu } = await supabase.from("menu_items").select("*").order("category").order("sort_order");
  const menuItems = (menu ?? []) as MenuItem[];

  return (
    <Section eyebrow="supabase menu" title="Menu AMINO">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {menuItems.map((item) => <MenuCard key={item.id} item={item} />)}
      </div>
    </Section>
  );
  const { data: menu = [] } = await supabase.from("menu_items").select("*").order("category").order("sort_order");
  return <Section eyebrow="supabase menu" title="Menu AMINO"><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{(menu as MenuItem[]).map((item) => <MenuCard key={item.id} item={item} />)}</div></Section>;
}
