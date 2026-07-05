import Link from "next/link";
import { RotateCcw } from "lucide-react";
import type { GenerationHistoryRow } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";

export function HistoryList({ histories }: { histories: GenerationHistoryRow[] }) {
  return (
    <div className="space-y-4">
      {histories.map((item) => (
        <article key={item.id} className="soft-border rounded-lg bg-rice p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-soot/55">{formatDateTime(item.created_at)}</p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
                {item.result_payload.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-soot/66">
                {item.request_payload.cities.join(" / ")} · {item.request_payload.totalDays} 天 ·{" "}
                {item.request_payload.preferences.join("、")}
              </p>
            </div>
            <Link
              href={`/planner?from=${item.id}`}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-rice transition hover:bg-moss"
            >
              <RotateCcw className="h-4 w-4" />
              基于历史重新生成
            </Link>
          </div>
        </article>
      ))}
      {histories.length === 0 ? (
        <div className="soft-border rounded-lg bg-white/70 p-10 text-center text-sm text-soot/68">
          暂无 AI 生成历史。
        </div>
      ) : null}
    </div>
  );
}
