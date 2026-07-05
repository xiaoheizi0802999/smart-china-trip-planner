"use client";

import { Copy, Heart, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { DayPlanCard } from "@/components/day-plan-card";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { AiTravelPlan } from "@/lib/types";

export function TripResult({
  planId,
  result,
  onRegenerate
}: {
  planId?: string;
  result: AiTravelPlan;
  onRegenerate?: () => void;
}) {
  const supabase = createSupabaseBrowserClient();

  async function copyPlan() {
    await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    toast.success("行程 JSON 已复制");
  }

  async function favoritePlan() {
    if (!planId) {
      toast.message("生成完成后可收藏");
      return;
    }

    const { error } = await supabase
      .from("planner_results")
      .update({ is_favorited: true })
      .eq("id", planId);

    if (error) {
      toast.error(error.message);
      return;
    }

    const response = await fetch("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        itemType: "planner_result",
        itemId: planId,
        title: result.title,
        coverImageUrl: null
      })
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      toast.error(data.error || "收藏失败，请重试");
      return;
    }

    toast.success("已收藏到你的旅行手册");
  }

  return (
    <section className="space-y-6">
      <div className="soft-border rounded-lg bg-rice p-7 shadow-soft">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-wine">
              AI Journey
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink">{result.title}</h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-soot/70">{result.overview}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={favoritePlan}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-soot/12 px-4 py-2 text-sm transition hover:bg-white"
            >
              <Heart className="h-4 w-4" />
              收藏
            </button>
            <button
              onClick={copyPlan}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-soot/12 px-4 py-2 text-sm transition hover:bg-white"
            >
              <Copy className="h-4 w-4" />
              复制
            </button>
            {onRegenerate ? (
              <button
                onClick={onRegenerate}
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-rice transition hover:bg-moss"
              >
                <RefreshCw className="h-4 w-4" />
                重新生成
              </button>
            ) : null}
          </div>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {result.cityArrangement.map((item) => (
            <span key={item} className="rounded-lg bg-porcelain px-4 py-3 text-sm text-soot/72">
              {item}
            </span>
          ))}
        </div>
      </div>
      {result.dailyRoutes.map((day) => (
        <DayPlanCard key={`${day.day}-${day.city}`} day={day} />
      ))}
      <div className="soft-border grid gap-5 rounded-lg bg-white/70 p-6 md:grid-cols-3">
        <div>
          <p className="font-semibold text-ink">注意事项</p>
          <p className="mt-3 text-sm leading-7 text-soot/68">{result.notes.join("；")}</p>
        </div>
        <div>
          <p className="font-semibold text-ink">适合人群</p>
          <p className="mt-3 text-sm leading-7 text-soot/68">{result.suitableFor.join("、")}</p>
        </div>
        <div>
          <p className="font-semibold text-ink">预算提示</p>
          <p className="mt-3 text-sm leading-7 text-soot/68">{result.budgetTips.join("；")}</p>
        </div>
      </div>
    </section>
  );
}
