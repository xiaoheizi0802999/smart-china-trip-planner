import { ContentListPage } from "@/components/content/content-list-page";
import { createContentFilters, getContentConfig } from "@/lib/content/config";
import { getContentList, getFavoriteKeySet } from "@/lib/content/queries";
import { pageHeroImages } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function EntertainmentPage({
  searchParams
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const filters = createContentFilters((await searchParams) || {});
  const config = getContentConfig("entertainment");
  const [result, favoriteKeys] = await Promise.all([getContentList("entertainment", filters), getFavoriteKeySet()]);

  return (
    <ContentListPage
      config={config}
      filters={filters}
      items={result.items}
      favoriteKeys={favoriteKeys}
      configured={result.configured}
      error={result.error}
      heroImage={pageHeroImages.night}
    />
  );
}
