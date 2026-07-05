import Link from "next/link";
import { getPrimaryNavigation } from "@/lib/content/config";

export function Footer() {
  const nav = getPrimaryNavigation();

  return (
    <footer className="bg-ink py-12 text-rice">
      <div className="container-shell grid gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="font-serif text-2xl font-semibold">China Vista</p>
          <p className="mt-1 text-xs uppercase tracking-[0.28em] text-rice/48">视界中国</p>
          <p className="mt-5 max-w-md text-sm leading-7 text-rice/62">
            一个以自然风景、中国城市旅行、人文街景、美食与旅途镜头为核心的智能旅行规划平台。
            内容来自 Supabase，灵感可以继续进入 AI 规划。
          </p>
        </div>
        <div className="space-y-3 text-sm text-rice/68">
          <p className="font-semibold text-rice">Explore</p>
          {nav.slice(1, 7).map((item) => (
            <Link key={item.href} href={item.href} className="block transition hover:text-rice">
              {item.label}
            </Link>
          ))}
        </div>
        <div className="space-y-3 text-sm text-rice/68">
          <p className="font-semibold text-rice">Product</p>
          <Link href="/planner" className="block transition hover:text-rice">
            AI 规划
          </Link>
          <Link href="/favorites" className="block transition hover:text-rice">
            我的收藏
          </Link>
          <Link href="/metro" className="block transition hover:text-rice">
            地铁辅助
          </Link>
          <Link href="/vip" className="block transition hover:text-rice">
            VIP Club
          </Link>
        </div>
      </div>
    </footer>
  );
}
