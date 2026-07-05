"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowRight, ArrowUp, Trash2, WandSparkles } from "lucide-react";
import { toast } from "sonner";
import { LoadingRoute } from "@/components/loading-route";
import { TripResult } from "@/components/trip-result";
import { budgetOptions, cityOptions, paceOptions, preferenceOptions } from "@/lib/data";
import type { PlannerItemRow } from "@/lib/content/types";
import type { AiTravelPlan, PlannerPayload } from "@/lib/types";
import { cn } from "@/lib/utils";

type PlannerResponse = {
  plan: { id: string };
  aiResult: AiTravelPlan;
  remainingQuota: number;
};

function distributeDays(totalDays: number, cities: string[]) {
  if (cities.length === 0) return {};
  const base = Math.floor(totalDays / cities.length);
  const remainder = totalDays % cities.length;

  return Object.fromEntries(
    cities.map((city, index) => [city, base + (index < remainder ? 1 : 0)])
  );
}

export function PlannerForm({
  initialRemaining,
  plannerItems = []
}: {
  initialRemaining?: number;
  plannerItems?: PlannerItemRow[];
}) {
  const router = useRouter();
  const itemCities = Array.from(new Set(plannerItems.map((item) => item.city).filter(Boolean))) as string[];
  const initialCities = itemCities.length > 0 ? itemCities : ["北京", "上海"];
  const [totalDays, setTotalDays] = useState(5);
  const [cities, setCities] = useState<string[]>(initialCities);
  const [manualAllocation, setManualAllocation] = useState(false);
  const [allocation, setAllocation] = useState<Record<string, number>>(() =>
    distributeDays(5, initialCities)
  );
  const [preferences, setPreferences] = useState<string[]>(["美食", "City Walk", "夜景"]);
  const [pace, setPace] = useState("适中");
  const [budget, setBudget] = useState("中等");
  const [extraRequirements, setExtraRequirements] = useState("");
  const [items, setItems] = useState(plannerItems);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiTravelPlan | null>(null);
  const [planId, setPlanId] = useState<string | undefined>();

  const allocatedTotal = Object.values(allocation).reduce((sum, day) => sum + Number(day || 0), 0);

  function toggleCity(city: string) {
    const next = cities.includes(city) ? cities.filter((item) => item !== city) : [...cities, city];
    setCities(next);
    setAllocation((currentAllocation) => {
      if (!manualAllocation) return distributeDays(totalDays, next);
      return Object.fromEntries(next.map((item) => [item, currentAllocation[item] || 1]));
    });
  }

  function toggleAllocationMode() {
    const next = !manualAllocation;
    setManualAllocation(next);
    if (!next) setAllocation(distributeDays(totalDays, cities));
  }

  function togglePreference(tag: string) {
    setPreferences((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]
    );
  }

  async function removePlannerItem(id: string) {
    const response = await fetch(`/api/planner/items?id=${id}`, { method: "DELETE" });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      toast.error(data.error || "删除待规划项目失败");
      return;
    }
    setItems((current) => current.filter((item) => item.id !== id));
    toast.success("已移出 AI 规划");
    router.refresh();
  }

  async function movePlannerItem(id: string, direction: -1 | 1) {
    const currentIndex = items.findIndex((item) => item.id === id);
    const targetIndex = currentIndex + direction;
    if (currentIndex < 0 || targetIndex < 0 || targetIndex >= items.length) return;

    const nextItems = [...items];
    const current = nextItems[currentIndex];
    const target = nextItems[targetIndex];
    nextItems[currentIndex] = { ...target, priority: current.priority };
    nextItems[targetIndex] = { ...current, priority: target.priority };
    setItems(nextItems);

    await Promise.all([
      fetch("/api/planner/items", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: current.id, priority: target.priority })
      }),
      fetch("/api/planner/items", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: target.id, priority: current.priority })
      })
    ]);
    router.refresh();
  }

  async function submitPlan() {
    if (cities.length === 0 || preferences.length === 0) {
      toast.error("请选择城市和旅行偏好");
      return;
    }
    if (allocatedTotal !== totalDays) {
      toast.error("每个城市天数之和需要等于旅行总天数");
      return;
    }

    const payload: PlannerPayload = {
      totalDays,
      cities,
      cityDayAllocation: allocation,
      preferences: preferences as PlannerPayload["preferences"],
      pace: pace as PlannerPayload["pace"],
      budget: budget as PlannerPayload["budget"],
      extraRequirements
    };

    setLoading(true);
    const response = await fetch("/api/planner/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = (await response.json()) as PlannerResponse & {
      error?: string;
      upgradeRequired?: boolean;
    };
    setLoading(false);

    if (response.status === 401) {
      router.push("/login?next=/planner");
      return;
    }
    if (!response.ok) {
      toast.error(data.error || "生成失败，请稍后重试");
      if (data.upgradeRequired) router.push("/vip");
      return;
    }

    setResult(data.aiResult);
    setPlanId(data.plan.id);
    toast.success(`行程已生成，今日剩余 ${data.remainingQuota} 次`);
    router.refresh();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="soft-border rounded-lg bg-rice p-6 shadow-soft">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-wine">Planner</p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-ink">生成你的中国路线</h1>
          </div>
          {typeof initialRemaining === "number" ? (
            <span className="rounded-full bg-bamboo/10 px-4 py-2 text-sm text-bamboo">
              剩余 {initialRemaining} 次
            </span>
          ) : null}
        </div>

        {items.length > 0 ? (
          <div className="mb-6 rounded-lg bg-white/70 p-4">
            <p className="text-sm font-semibold text-ink">已加入 AI 规划</p>
            <div className="mt-3 grid gap-3">
              {items.map((item, index) => (
                <div key={item.id} className="flex items-center justify-between gap-3 rounded-lg bg-rice p-3">
                  <div>
                    <p className="text-sm font-medium text-ink">{item.title}</p>
                    <p className="text-xs text-soot/54">{item.city || "旅行内容"} · {item.item_type}</p>
                  </div>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => movePlannerItem(item.id, -1)}
                      disabled={index === 0}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-soot/10 disabled:opacity-30"
                      aria-label="上移"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => movePlannerItem(item.id, 1)}
                      disabled={index === items.length - 1}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-soot/10 disabled:opacity-30"
                      aria-label="下移"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removePlannerItem(item.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-soot/10 text-wine"
                      aria-label="删除"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="space-y-6">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-soot">旅行总天数</span>
            <input
              type="number"
              min={1}
              max={30}
              value={totalDays}
              onChange={(event) => {
                const next = Number(event.target.value);
                setTotalDays(next);
                if (!manualAllocation) setAllocation(distributeDays(next, cities));
              }}
              className="focus-ring w-full rounded-lg border border-soot/12 bg-white/72 px-4 py-3 text-sm"
            />
          </label>
          <div>
            <p className="mb-3 text-sm font-medium text-soot">选择城市</p>
            <div className="flex flex-wrap gap-2">
              {cityOptions.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => toggleCity(city)}
                  className={cn(
                    "focus-ring rounded-full border px-4 py-2 text-sm transition",
                    cities.includes(city)
                      ? "border-bamboo bg-bamboo text-white"
                      : "border-soot/12 bg-white/70 hover:bg-white"
                  )}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-soot">城市天数分配</p>
              <button
                type="button"
                onClick={toggleAllocationMode}
                className="rounded-full bg-porcelain px-3 py-1 text-xs text-soot/70"
              >
                {manualAllocation ? "手动分配" : "自动分配"}
              </button>
            </div>
            <div className="grid gap-3">
              {cities.map((city) => (
                <label key={city} className="flex items-center justify-between rounded-lg bg-white/70 p-3">
                  <span className="text-sm font-medium">{city}</span>
                  <input
                    type="number"
                    min={1}
                    disabled={!manualAllocation}
                    value={allocation[city] || 1}
                    onChange={(event) =>
                      setAllocation((current) => ({ ...current, [city]: Number(event.target.value) }))
                    }
                    className="w-24 rounded-lg border border-soot/10 bg-rice px-3 py-2 text-sm disabled:opacity-60"
                  />
                </label>
              ))}
            </div>
            <p className={cn("mt-2 text-xs", allocatedTotal === totalDays ? "text-bamboo" : "text-wine")}>
              已分配 {allocatedTotal} / {totalDays} 天
            </p>
          </div>
          <div>
            <p className="mb-3 text-sm font-medium text-soot">旅行偏好</p>
            <div className="flex flex-wrap gap-2">
              {preferenceOptions.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => togglePreference(tag)}
                  className={cn(
                    "focus-ring rounded-full border px-4 py-2 text-sm transition",
                    preferences.includes(tag)
                      ? "border-wine bg-wine text-white"
                      : "border-soot/12 bg-white/70 hover:bg-white"
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label>
              <span className="mb-2 block text-sm font-medium text-soot">出行节奏</span>
              <select
                value={pace}
                onChange={(event) => setPace(event.target.value)}
                className="focus-ring w-full rounded-lg border border-soot/12 bg-white/72 px-4 py-3 text-sm"
              >
                {paceOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="mb-2 block text-sm font-medium text-soot">预算偏好</span>
              <select
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
                className="focus-ring w-full rounded-lg border border-soot/12 bg-white/72 px-4 py-3 text-sm"
              >
                {budgetOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-soot">补充需求</span>
            <textarea
              value={extraRequirements}
              onChange={(event) => setExtraRequirements(event.target.value)}
              rows={4}
              className="focus-ring w-full resize-none rounded-lg border border-soot/12 bg-white/72 px-4 py-3 text-sm"
              placeholder="例如：想少走路、带父母、喜欢茶馆、希望安排高铁衔接..."
            />
          </label>
          <button
            type="button"
            onClick={submitPlan}
            disabled={loading}
            className="focus-ring flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-rice transition hover:-translate-y-0.5 hover:bg-moss disabled:cursor-not-allowed disabled:opacity-60"
          >
            <WandSparkles className="h-4 w-4" />
            {loading ? "正在生成" : "生成行程"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="space-y-6">
        {loading ? <LoadingRoute /> : null}
        {result ? (
          <TripResult planId={planId} result={result} onRegenerate={submitPlan} />
        ) : (
          <div className="soft-border rounded-lg bg-white/60 p-8">
            <p className="font-serif text-2xl font-semibold text-ink">一份路线会出现在这里</p>
            <p className="mt-4 text-sm leading-7 text-soot/68">
              生成后会保存到“我的规划”和“历史记录”。你可以收藏、复制或基于当前条件重新生成。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
