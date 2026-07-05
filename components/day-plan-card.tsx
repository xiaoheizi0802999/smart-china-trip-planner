import type { DayPlan } from "@/lib/types";

export function DayPlanCard({ day }: { day: DayPlan }) {
  return (
    <article className="soft-border rounded-lg bg-white/72 p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-wine">
            Day {day.day} · {day.city}
          </p>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">{day.theme}</h3>
        </div>
        <span className="rounded-full bg-bamboo/10 px-4 py-2 text-sm text-bamboo">
          {day.budgetTip}
        </span>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          ["上午", day.morning],
          ["下午", day.afternoon],
          ["晚上", day.evening]
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg bg-porcelain/80 p-4">
            <p className="text-sm font-semibold text-ink">{label}</p>
            <p className="mt-2 text-sm leading-7 text-soot/68">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-4 text-sm leading-7 text-soot/68 md:grid-cols-2">
        <p>
          <span className="font-semibold text-soot">景点：</span>
          {day.recommendedSpots.join("、")}
        </p>
        <p>
          <span className="font-semibold text-soot">美食：</span>
          {day.foodRecommendations.join("、")}
        </p>
        <p>
          <span className="font-semibold text-soot">拍照：</span>
          {day.photoTips.join("、")}
        </p>
        <p>
          <span className="font-semibold text-soot">交通：</span>
          {day.transportAdvice}
        </p>
      </div>
    </article>
  );
}
