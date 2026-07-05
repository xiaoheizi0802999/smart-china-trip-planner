import { PageHero } from "@/components/page-hero";
import { PlannerForm } from "@/components/planner-form";
import { requireUser } from "@/lib/auth";
import { pageHeroImages } from "@/lib/data";
import { calculateQuotaState } from "@/lib/quota";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { UserProfile } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function PlannerPage() {
  const user = await requireUser();
  const supabase = await createSupabaseServerClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle<UserProfile>();
  const { data: plannerItems } = await supabase
    .from("planner_items")
    .select("*")
    .eq("user_id", user.id)
    .order("priority", { ascending: true })
    .order("created_at", { ascending: true });
  const quota = calculateQuotaState({
    vipStatus: Boolean(profile?.vip_status),
    dailyQuota: profile?.daily_quota,
    usedQuota: profile?.used_quota,
    lastQuotaResetAt: profile?.last_quota_reset_at
  });

  return (
    <main className="min-h-screen bg-rice">
      <PageHero
        eyebrow="AI Travel Planner"
        title="从影像灵感，生成一份可以出发的中国路线"
        description="选择城市、天数、偏好、预算和节奏，AI 会把旅行灵感整理成每天可执行的路线。"
        image={pageHeroImages.planner}
      />
      <section className="container-shell py-20">
        <PlannerForm initialRemaining={quota.remainingQuota} plannerItems={plannerItems || []} />
      </section>
    </main>
  );
}
