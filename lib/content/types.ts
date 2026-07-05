import type { ContentType } from "@/lib/content/config";

export type ContentItem = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  city: string;
  province: string | null;
  category: string;
  budget_level: string;
  recommended_days: number;
  recommended_duration: string | null;
  recommended_season: string | null;
  suitable_for: string[];
  tags: string[];
  cover_image_url: string;
  hero_image_url: string | null;
  gallery: string[];
  average_cost: string | null;
  difficulty: string | null;
  address: string | null;
  transport: string | null;
  tips: string[];
  highlights: Array<{ title: string; text: string }>;
  route_suggestions: Array<{ title: string; text: string }>;
  featured: boolean;
  created_at: string;
  updated_at: string;
};

export type FavoriteRow = {
  id: string;
  user_id: string;
  item_type: ContentType | "planner_result";
  item_id: string;
  item_slug: string | null;
  title: string;
  cover_image_url: string | null;
  created_at: string;
};

export type PlannerItemRow = {
  id: string;
  user_id: string;
  item_type: ContentType;
  item_id: string;
  title: string;
  city: string | null;
  cover_image_url: string | null;
  priority: number;
  notes: string | null;
  created_at: string;
};

export type ContentQueryResult = {
  items: ContentItem[];
  configured: boolean;
  error?: string;
};

export type ContentDetailResult = {
  item: ContentItem | null;
  configured: boolean;
  error?: string;
};
