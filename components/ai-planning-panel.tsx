import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { aiPlanningFeature } from "@/lib/data";

export function AiPlanningPanel() {
  return (
    <section className="bg-moss py-20 text-rice">
      <div className="container-shell grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold">AI Travel Planner</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight">
            {aiPlanningFeature.title}
          </h2>
        </div>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-base leading-8 text-rice/72">{aiPlanningFeature.description}</p>
          <Link
            href={aiPlanningFeature.href}
            className="focus-ring inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-rice px-6 py-3 text-sm font-semibold text-ink transition hover:-translate-y-1 hover:bg-white"
          >
            <Sparkles className="h-4 w-4" />
            {aiPlanningFeature.action}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
