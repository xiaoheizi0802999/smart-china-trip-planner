import { HistoryList } from "@/components/history-list";
import { PageHero } from "@/components/page-hero";
import { requireUser } from "@/lib/auth";
import { pageHeroImages } from "@/lib/data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { GenerationHistoryRow } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function HistoryPage() {
  const user = await requireUser();
  const supabase = await createSupabaseServerClient();
  const { data: histories } = await supabase
    .from("generation_history")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen bg-rice">
      <PageHero
        eyebrow="History"
        title="历史记录"
        description="每一次生成都是一次路线试映，你可以回看，也可以基于历史再次生成。"
        image={pageHeroImages.rail}
      />
      <section className="container-shell py-20">
        <HistoryList histories={(histories || []) as GenerationHistoryRow[]} />
      </section>
    </main>
  );
}
