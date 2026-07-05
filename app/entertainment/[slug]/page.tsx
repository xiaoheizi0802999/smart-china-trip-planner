import { notFound } from "next/navigation";
import { ContentDetailView } from "@/components/content/content-detail-view";
import { PageHero } from "@/components/page-hero";
import { getContentConfig } from "@/lib/content/config";
import { getContentDetail, getFavoriteKeySet } from "@/lib/content/queries";
import { pageHeroImages } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function EntertainmentDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const config = getContentConfig("entertainment");
  const [result, favoriteKeys] = await Promise.all([
    getContentDetail("entertainment", slug),
    getFavoriteKeySet()
  ]);

  if (!result.item && result.configured) notFound();
  if (!result.item) {
    return (
      <main className="min-h-screen bg-rice">
        <PageHero
          eyebrow={config.label}
          title="请先配置 Supabase 内容数据"
          description={result.error || "详情页会根据 URL slug 从 Supabase 读取，不使用 mock 内容。"}
          image={pageHeroImages.night}
          compact
        />
      </main>
    );
  }

  return (
    <ContentDetailView
      config={config}
      item={result.item}
      favorited={favoriteKeys.has(`entertainment:${result.item.id}`)}
    />
  );
}
