import Link from "next/link";
import type { ContentTypeConfig } from "@/lib/content/config";

export function ContentEmpty({
  config,
  configured,
  error
}: {
  config: ContentTypeConfig;
  configured: boolean;
  error?: string;
}) {
  return (
    <div className="soft-border rounded-lg bg-white/72 p-8 text-center shadow-soft">
      <h2 className="font-serif text-3xl font-semibold text-ink">
        {configured ? config.emptyTitle : "请先配置 Supabase 内容数据"}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-soot/66">
        {error ||
          (configured
            ? "换一个关键词或筛选条件试试。"
            : "当前环境没有检测到 NEXT_PUBLIC_SUPABASE_URL 和 NEXT_PUBLIC_SUPABASE_ANON_KEY，因此不会用 mock 数据冒充正式内容。配置 Supabase 并执行 seed 后这里会显示真实数据。")}
      </p>
      <Link
        href={config.basePath}
        className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-rice"
      >
        返回全部{config.label}
      </Link>
    </div>
  );
}
