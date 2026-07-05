import { PageHero } from "@/components/page-hero";
import { ContentCard } from "@/components/content/content-card";
import { ContentEmpty } from "@/components/content/content-empty";
import { ContentFiltersBar } from "@/components/content/content-filters";
import type { ContentFilters, ContentTypeConfig } from "@/lib/content/config";
import type { ContentItem } from "@/lib/content/types";

export function ContentListPage({
  config,
  filters,
  items,
  favoriteKeys,
  configured,
  error,
  heroImage
}: {
  config: ContentTypeConfig;
  filters: ContentFilters;
  items: ContentItem[];
  favoriteKeys: Set<string>;
  configured: boolean;
  error?: string;
  heroImage: string;
}) {
  return (
    <main className="min-h-screen bg-rice">
      <PageHero
        eyebrow={config.heroEyebrow}
        title={config.heroTitle}
        description={config.heroDescription}
        image={heroImage}
      />
      <section className="container-shell py-12">
        <ContentFiltersBar filters={filters} />
        <div className="mt-10">
          {items.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <ContentCard
                  key={item.id}
                  item={item}
                  config={config}
                  favorited={favoriteKeys.has(`${config.type}:${item.id}`)}
                />
              ))}
            </div>
          ) : (
            <ContentEmpty config={config} configured={configured} error={error} />
          )}
        </div>
      </section>
    </main>
  );
}
