import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, WalletCards } from "lucide-react";
import { ContentActions } from "@/components/content/content-actions";
import type { ContentTypeConfig } from "@/lib/content/config";
import type { ContentItem } from "@/lib/content/types";

export function ContentCard({
  item,
  config,
  favorited
}: {
  item: ContentItem;
  config: ContentTypeConfig;
  favorited: boolean;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg bg-rice shadow-soft">
      <Link href={`${config.basePath}/${item.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden bg-ink">
          <Image
            src={item.cover_image_url}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-center transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/78 via-ink/10 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-ink/58 px-3 py-1 text-xs text-rice backdrop-blur">
            {item.category}
          </span>
          <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/24 bg-white/12 text-rice backdrop-blur transition group-hover:bg-rice group-hover:text-ink">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-2 text-xs text-soot/58">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {item.city}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {item.recommended_days} 天
          </span>
          <span className="inline-flex items-center gap-1">
            <WalletCards className="h-3.5 w-3.5" />
            {item.budget_level}
          </span>
        </div>
        <Link href={`${config.basePath}/${item.slug}`}>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-ink">{item.title}</h2>
        </Link>
        <p className="mt-3 min-h-[5.25rem] line-clamp-3 text-sm leading-7 text-soot/68">
          {item.summary}
        </p>
        <div className="mt-4 flex min-h-[2rem] flex-wrap gap-2">
          {item.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="rounded-full bg-porcelain px-3 py-1 text-xs text-soot/62">
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-5">
          <ContentActions
            itemType={config.type}
            itemId={item.id}
            itemSlug={item.slug}
            title={item.title}
            city={item.city}
            coverImageUrl={item.cover_image_url}
            initialFavorited={favorited}
            compact
          />
        </div>
      </div>
    </article>
  );
}
