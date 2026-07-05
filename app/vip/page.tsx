import Link from "next/link";
import { Check, X } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { VipPlanCard } from "@/components/vip-plan-card";
import { getCurrentProfile } from "@/lib/auth";
import { pageHeroImages } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function VipPage() {
  const profile = await getCurrentProfile();
  const rows = [
    ["每日 AI 规划次数", "3 次", "20 次"],
    ["基础行程生成", "支持", "更详细"],
    ["保存和收藏", "有限", "更多历史和收藏"],
    ["城市组合", "基础", "更多城市组合"],
    ["生成优先级", "普通", "优先生成"]
  ];

  return (
    <main className="min-h-screen bg-rice">
      <PageHero
        eyebrow="VIP Club"
        title="像旅行影像俱乐部一样使用 AI 规划"
        description="看见一段城市影像，也能立刻把它变成一份路线。VIP mock payment 不接真实支付，但订单、会员时间和每日额度都会写入 Supabase。"
        image={pageHeroImages.human}
      >
        {profile ? (
          <p className="inline-flex rounded-full border border-white/16 bg-white/10 px-4 py-2 text-sm text-rice/78 backdrop-blur">
            当前状态：{profile.vip_status ? "VIP" : "普通用户"} · 到期时间：
            {formatDate(profile.vip_end_at)}
          </p>
        ) : (
          <Link href="/login?next=/vip" className="inline-flex rounded-full bg-rice px-5 py-3 text-sm text-ink">
            登录后开通
          </Link>
        )}
      </PageHero>

      <section className="container-shell grid gap-10 py-20 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="soft-border rounded-lg bg-white/72 p-7 shadow-soft">
          <h2 className="font-serif text-3xl font-semibold text-ink">普通用户与 VIP 权益</h2>
          <p className="mt-4 text-sm leading-7 text-soot/68">
            保留完整产品闭环：普通用户每日 3 次 AI 规划，VIP 每日 20 次，并支持更详细的路线生成与更多保存能力。
          </p>
          <div className="mt-8 overflow-hidden rounded-lg border border-soot/10">
            <div className="grid grid-cols-3 bg-ink px-5 py-4 text-sm font-semibold text-rice">
              <span>权益</span>
              <span>普通用户</span>
              <span>VIP 用户</span>
            </div>
            {rows.map(([label, normal, vip]) => (
              <div
                key={label}
                className="grid grid-cols-3 border-t border-soot/10 px-5 py-4 text-sm text-soot/70"
              >
                <span className="font-medium text-ink">{label}</span>
                <span className="flex items-center gap-2">
                  {normal === "支持" ? (
                    <Check className="h-4 w-4 text-bamboo" />
                  ) : (
                    <X className="h-4 w-4 text-wine" />
                  )}
                  {normal}
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-bamboo" />
                  {vip}
                </span>
              </div>
            ))}
          </div>
        </div>
        <VipPlanCard isVip={Boolean(profile?.vip_status)} />
      </section>
    </main>
  );
}
