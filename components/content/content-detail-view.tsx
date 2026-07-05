import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, MapPin, WalletCards } from "lucide-react";
import { ContentActions } from "@/components/content/content-actions";
import { PageHero } from "@/components/page-hero";
import type { ContentTypeConfig } from "@/lib/content/config";
import type { ContentItem } from "@/lib/content/types";

export function ContentDetailView({
  config,
  item,
  favorited
}: {
  config: ContentTypeConfig;
  item: ContentItem;
  favorited: boolean;
}) {
  return (
    <main className="min-h-screen bg-rice">
      <PageHero
        eyebrow={config.label}
        title={item.title}
        description={item.summary}
        image={item.hero_image_url || item.cover_image_url}
        compact
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href={config.basePath} className="inline-flex items-center gap-2 text-sm text-rice/78 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            返回{config.label}
          </Link>
          <ContentActions
            itemType={config.type}
            itemId={item.id}
            itemSlug={item.slug}
            title={item.title}
            city={item.city}
            coverImageUrl={item.cover_image_url}
            initialFavorited={favorited}
          />
        </div>
      </PageHero>
      <section className="container-shell grid gap-10 py-20 lg:grid-cols-[1.05fr_0.75fr]">
        <article className="soft-border rounded-lg bg-white/78 p-7 shadow-soft">
          <div className="flex flex-wrap gap-3 text-sm text-soot/62">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {item.city}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {item.recommended_days} 天 / {item.recommended_duration || "半日到一日"}
            </span>
            <span className="inline-flex items-center gap-1">
              <WalletCards className="h-4 w-4" />
              {item.average_cost || item.budget_level}
            </span>
          </div>
          <p className="mt-6 text-base leading-8 text-soot/76">{item.description}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {item.highlights.map((highlight) => (
              <div key={highlight.title} className="rounded-lg bg-porcelain p-5">
                <h2 className="font-serif text-2xl font-semibold text-ink">{highlight.title}</h2>
                <p className="mt-3 text-sm leading-7 text-soot/68">{highlight.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h2 className="font-serif text-3xl font-semibold text-ink">推荐路线与玩法</h2>
            <div className="mt-5 grid gap-4">
              {item.route_suggestions.map((route) => (
                <div key={route.title} className="rounded-lg border border-soot/10 bg-rice p-5">
                  <h3 className="font-semibold text-ink">{route.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-soot/68">{route.text}</p>
                </div>
              ))}
            </div>
          </div>
        </article>

        <aside className="space-y-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-ink shadow-soft">
            <Image
              src={item.cover_image_url}
              alt={item.title}
              fill
              sizes="(max-width: 1024px) 100vw, 34vw"
              className="object-cover"
            />
          </div>
          <div className="soft-border rounded-lg bg-white/78 p-6 shadow-soft">
            <h2 className="font-serif text-2xl font-semibold text-ink">旅行提示</h2>
            <div className="mt-4 space-y-3 text-sm leading-7 text-soot/68">
              <p>交通：{item.transport || "建议结合地铁、步行和高铁安排。"}</p>
              <p>地址：{item.address || `${item.city}核心旅行区域`}</p>
              <p>难度：{item.difficulty || "轻松"}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {[...item.tags, ...item.suitable_for].slice(0, 8).map((tag) => (
                <span key={tag} className="rounded-full bg-porcelain px-3 py-1 text-xs text-soot/62">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          {item.tips.length > 0 ? (
            <div className="soft-border rounded-lg bg-white/78 p-6 shadow-soft">
              <h2 className="font-serif text-2xl font-semibold text-ink">注意事项</h2>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-soot/68">
                {item.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </section>
    </main>
  );
}
