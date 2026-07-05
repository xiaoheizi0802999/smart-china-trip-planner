import { PageHero } from "@/components/page-hero";
import { TripsBrowser } from "@/components/trips-browser";
import { requireUser } from "@/lib/auth";
import { pageHeroImages } from "@/lib/data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { PlannerResultRow } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function TripsPage() {
  const user = await requireUser();
  const supabase = await createSupabaseServerClient();
  const { data: trips } = await supabase
    .from("planner_results")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen bg-rice">
      <PageHero
        eyebrow="My Trips"
        title="我的行程"
        description="这里保存每一次 AI 规划出来的路线，像一排可以再次翻开的旅行手册。"
        image={pageHeroImages.planner}
      />
      <section className="container-shell py-20">
        <TripsBrowser initialTrips={(trips || []) as PlannerResultRow[]} />
      </section>
    </main>
  );
}
