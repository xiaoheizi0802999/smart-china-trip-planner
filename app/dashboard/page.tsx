import Link from "next/link";
import { ArrowRight, Crown, Map as MapIcon, Route } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { QuotaBadge } from "@/components/quota-badge";
import { TripCard } from "@/components/trip-card";
import { requireUser } from "@/lib/auth";
import { pageHeroImages } from "@/lib/data";
import { calculateQuotaState } from "@/lib/quota";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { PlannerResultRow, UserProfile } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await requireUser();
  const supabase = await createSupabaseServerClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle<UserProfile>();
  const { data: recentTrips } = await supabase
    .from("planner_results")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(3);

  const { data: favoriteRows } = await supabase
    .from("favorites")
    .select("item_id, created_at")
    .eq("user_id", user.id)
    .eq("item_type", "planner_result")
    .order("created_at", { ascending: false })
    .limit(6);

  const favoriteTripIds = (favoriteRows || []).map((item) => item.item_id);
  let favoriteTrips: PlannerResultRow[] = [];

  if (favoriteTripIds.length > 0) {
    const { data: favoriteTripRows } = await supabase
      .from("planner_results")
      .select("*")
      .eq("user_id", user.id)
      .in("id", favoriteTripIds);

    const favoriteTripMap = new Map(
      ((favoriteTripRows || []) as PlannerResultRow[]).map((trip) => [
        trip.id,
        { ...trip, is_favorited: true }
      ])
    );
    favoriteTrips = favoriteTripIds
      .map((id) => favoriteTripMap.get(id))
      .filter((trip): trip is PlannerResultRow => Boolean(trip))
      .slice(0, 3);
  }

  const quota = calculateQuotaState({
    vipStatus: Boolean(profile?.vip_status),
    dailyQuota: profile?.daily_quota,
    usedQuota: profile?.used_quota,
    lastQuotaResetAt: profile?.last_quota_reset_at
  });

  const quickLinks = [
    {
      href: "/planner",
      icon: Route,
      title: "开始 AI 规划",
      desc: "把影像灵感和已加入的内容转成一份真实可执行的中国旅行路线。"
    },
    {
      href: "/metro",
      icon: MapIcon,
      title: "地铁路线辅助",
      desc: "查看主要城市线路和模拟换乘建议，减少旅途中临时查找。"
    },
    {
      href: "/vip",
      icon: Crown,
      title: "开通 VIP",
      desc: "获得每日 20 次 AI 规划额度，以及更完整的历史与收藏能力。"
    }
  ];

  return (
    <main className="min-h-screen bg-rice">
      <PageHero
        eyebrow="Private Studio"
        title={`欢迎回来，${profile?.nickname || user.email?.split("@")[0] || "旅行者"}`}
        description="这里保存你的 AI 路线、收藏、会员额度和城市交通工具。"
        image={pageHeroImages.dashboard}
      >
        <div className="inline-flex">
          <QuotaBadge
            vip={Boolean(profile?.vip_status)}
            remaining={quota.remainingQuota}
            total={quota.dailyQuota}
          />
        </div>
      </PageHero>

      <section className="container-shell py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {quickLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="soft-border group rounded-lg bg-white/78 p-6 shadow-soft transition hover:-translate-y-1 hover:bg-white"
            >
              <item.icon className="h-6 w-6 text-bamboo" />
              <h2 className="mt-5 font-serif text-2xl font-semibold text-ink">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-soot/68">{item.desc}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-wine">
                进入
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <section>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-serif text-3xl font-semibold text-ink">最近生成的规划</h2>
              <Link href="/trips" className="text-sm text-wine">
                全部规划
              </Link>
            </div>
            <div className="grid gap-5">
              {((recentTrips || []) as PlannerResultRow[]).map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          </section>
          <section>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-serif text-3xl font-semibold text-ink">收藏的规划</h2>
              <Link href="/favorites" className="text-sm text-wine">
                查看收藏
              </Link>
            </div>
            <div className="grid gap-5">
              {favoriteTrips.length > 0 ? (
                favoriteTrips.map((trip) => <TripCard key={trip.id} trip={trip} />)
              ) : (
                <div className="soft-border rounded-lg bg-white/70 p-8 text-sm leading-7 text-soot/68">
                  还没有收藏的 AI 规划。打开“我的行程”，把想反复查看的路线收藏起来。
                  <Link href="/trips" className="mt-4 inline-flex text-wine">
                    去收藏规划
                  </Link>
                </div>
              )}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
