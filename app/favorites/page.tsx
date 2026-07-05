import { FavoritesList } from "@/components/favorites-list";
import { PageHero } from "@/components/page-hero";
import { requireUser } from "@/lib/auth";
import type { FavoriteRow } from "@/lib/content/types";
import { pageHeroImages } from "@/lib/data";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function FavoritesPage() {
  const user = await requireUser();
  const supabase = await createSupabaseServerClient();
  const { data: favorites } = await supabase
    .from("favorites")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen bg-rice">
      <PageHero
        eyebrow="Favorites"
        title="我的收藏"
        description="这里保存你收藏过的城市、风景、美食、人文、娱乐、精选专题和 AI 规划结果。"
        image={pageHeroImages.night}
      />
      <section className="container-shell py-20">
        <FavoritesList initialFavorites={(favorites || []) as FavoriteRow[]} />
      </section>
    </main>
  );
}
