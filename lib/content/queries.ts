import type { SupabaseClient } from "@supabase/supabase-js";
import type { ContentFilters, ContentType } from "@/lib/content/config";
import { getContentConfig } from "@/lib/content/config";
import type { ContentDetailResult, ContentItem, ContentQueryResult } from "@/lib/content/types";
import { hasSupabaseConfig } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type ContentListQuery = ReturnType<ReturnType<SupabaseClient["from"]>["select"]>;

function normalizeContentItem(row: Record<string, unknown>): ContentItem {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    summary: String(row.summary),
    description: String(row.description),
    city: String(row.city),
    province: row.province ? String(row.province) : null,
    category: String(row.category),
    budget_level: String(row.budget_level),
    recommended_days: Number(row.recommended_days || 1),
    recommended_duration: row.recommended_duration ? String(row.recommended_duration) : null,
    recommended_season: row.recommended_season ? String(row.recommended_season) : null,
    suitable_for: Array.isArray(row.suitable_for) ? (row.suitable_for as string[]) : [],
    tags: Array.isArray(row.tags) ? (row.tags as string[]) : [],
    cover_image_url: String(row.cover_image_url),
    hero_image_url: row.hero_image_url ? String(row.hero_image_url) : null,
    gallery: Array.isArray(row.gallery) ? (row.gallery as string[]) : [],
    average_cost: row.average_cost ? String(row.average_cost) : null,
    difficulty: row.difficulty ? String(row.difficulty) : null,
    address: row.address ? String(row.address) : null,
    transport: row.transport ? String(row.transport) : null,
    tips: Array.isArray(row.tips) ? (row.tips as string[]) : [],
    highlights: Array.isArray(row.highlights)
      ? (row.highlights as Array<{ title: string; text: string }>)
      : [],
    route_suggestions: Array.isArray(row.route_suggestions)
      ? (row.route_suggestions as Array<{ title: string; text: string }>)
      : [],
    featured: Boolean(row.featured),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at)
  };
}

function escapeLike(value: string) {
  return value.replaceAll("%", "\\%").replaceAll("_", "\\_");
}

export function applyContentFilters(
  query: ContentListQuery,
  filters: ContentFilters
): ContentListQuery {
  let next = query;

  if (filters.query) {
    const value = `%${escapeLike(filters.query)}%`;
    next = next.or(
      [
        `title.ilike.${value}`,
        `summary.ilike.${value}`,
        `description.ilike.${value}`,
        `city.ilike.${value}`,
        `category.ilike.${value}`,
        `tags.cs.{${filters.query}}`
      ].join(",")
    );
  }
  if (filters.city) next = next.eq("city", filters.city);
  if (filters.category) next = next.eq("category", filters.category);
  if (filters.budget) next = next.eq("budget_level", filters.budget);
  if (filters.days) next = next.lte("recommended_days", filters.days);
  if (filters.season) next = next.eq("recommended_season", filters.season);
  if (filters.audience) next = next.contains("suitable_for", [filters.audience]);
  if (filters.tag) next = next.contains("tags", [filters.tag]);

  return next;
}

export async function getContentList(
  type: ContentType,
  filters: ContentFilters = {}
): Promise<ContentQueryResult> {
  if (!hasSupabaseConfig()) {
    return { items: [], configured: false, error: "Supabase 尚未配置，无法读取正式内容数据。" };
  }

  const supabase = await createSupabaseServerClient();
  const config = getContentConfig(type);
  const query = applyContentFilters(
    supabase
      .from(config.table)
      .select("*")
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false }),
    filters
  );
  const { data, error } = await query;

  if (error) {
    return { items: [], configured: true, error: error.message };
  }

  return {
    items: ((data || []) as Record<string, unknown>[]).map(normalizeContentItem),
    configured: true
  };
}

export async function getContentDetail(type: ContentType, slug: string): Promise<ContentDetailResult> {
  if (!hasSupabaseConfig()) {
    return { item: null, configured: false, error: "Supabase 尚未配置，无法读取正式内容数据。" };
  }

  const supabase = await createSupabaseServerClient();
  const config = getContentConfig(type);
  const { data, error } = await supabase.from(config.table).select("*").eq("slug", slug).maybeSingle();

  if (error) {
    return { item: null, configured: true, error: error.message };
  }

  return {
    item: data ? normalizeContentItem(data as Record<string, unknown>) : null,
    configured: true
  };
}

export async function getContentItemById(type: ContentType, id: string) {
  if (!hasSupabaseConfig()) return null;
  const supabase = await createSupabaseServerClient();
  const config = getContentConfig(type);
  const { data } = await supabase.from(config.table).select("*").eq("id", id).maybeSingle();
  return data ? normalizeContentItem(data as Record<string, unknown>) : null;
}

export async function getFavoriteKeySet() {
  if (!hasSupabaseConfig()) return new Set<string>();

  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  if (!user) return new Set<string>();

  const { data } = await supabase
    .from("favorites")
    .select("item_type,item_id")
    .eq("user_id", user.id);

  return new Set((data || []).map((item) => `${item.item_type}:${item.item_id}`));
}
