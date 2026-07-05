import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { TripResult } from "@/components/trip-result";
import { requireUser } from "@/lib/auth";
import { pageHeroImages } from "@/lib/data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { PlannerResultRow } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function TripDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser();
  const supabase = await createSupabaseServerClient();
  const { data: trip } = await supabase
    .from("planner_results")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle<PlannerResultRow>();

  if (!trip) notFound();

  const cities = Array.from(new Set(trip.ai_result.dailyRoutes.map((day) => day.city)));

  return (
    <main className="min-h-screen bg-rice">
      <PageHero
        eyebrow="Trip Detail"
        title={trip.title}
        description={`${cities.join(" / ")} · ${trip.ai_result.dailyRoutes.length} 天`}
        image={pageHeroImages.planner}
        compact
      >
        <Link href="/trips" className="inline-flex items-center gap-2 text-sm text-rice/78 hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          返回我的规划
        </Link>
      </PageHero>
      <section className="container-shell py-20">
        <TripResult planId={trip.id} result={trip.ai_result} />
      </section>
    </main>
  );
}
