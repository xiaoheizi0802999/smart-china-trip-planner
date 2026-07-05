import { Sparkles } from "lucide-react";

export function QuotaBadge({
  vip,
  remaining,
  total
}: {
  vip?: boolean;
  remaining: number;
  total: number;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-gold/12 px-4 py-2 text-sm font-medium text-soot">
      <Sparkles className="h-4 w-4 text-gold" />
      {vip ? "VIP" : "普通"} 今日剩余 {remaining}/{total} 次
    </span>
  );
}
