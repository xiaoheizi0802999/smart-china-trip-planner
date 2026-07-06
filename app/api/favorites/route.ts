import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const favoriteSchema = z.object({
  itemType: z.enum(["city", "scenery", "food", "culture", "entertainment", "featured", "planner_result"]),
  itemId: z.string().uuid(),
  itemSlug: z.string().nullable().optional(),
  title: z.string().min(1),
  coverImageUrl: z.string().url().nullable().optional()
});

async function getUserAndClient() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  return { supabase, user };
}

async function syncPlannerResultFavoriteFlag({
  supabase,
  userId,
  itemType,
  itemId,
  favorited
}: {
  supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>;
  userId: string;
  itemType: string;
  itemId: string;
  favorited: boolean;
}) {
  const isPlannerResultFavorite = itemType === "planner_result";
  if (!isPlannerResultFavorite) return null;

  return supabase
    .from("planner_results")
    .update({ is_favorited: favorited })
    .eq("user_id", userId)
    .eq("id", itemId);
}

export async function GET() {
  const { supabase, user } = await getUserAndClient();
  if (!user) return NextResponse.json({ error: "请先登录" }, { status: 401 });

  const { data, error } = await supabase
    .from("favorites")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ favorites: data || [] });
}

export async function POST(request: Request) {
  const { supabase, user } = await getUserAndClient();
  if (!user) return NextResponse.json({ error: "请先登录后再收藏" }, { status: 401 });

  const parsed = favoriteSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "收藏参数不完整", issues: parsed.error.flatten() }, { status: 400 });
  }

  const { itemType, itemId, itemSlug, title, coverImageUrl } = parsed.data;
  const { data, error } = await supabase
    .from("favorites")
    .upsert(
      {
        user_id: user.id,
        item_type: itemType,
        item_id: itemId,
        item_slug: itemSlug || null,
        title,
        cover_image_url: coverImageUrl || null
      },
      { onConflict: "user_id,item_type,item_id" }
    )
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const syncError = await syncPlannerResultFavoriteFlag({
    supabase,
    userId: user.id,
    itemType,
    itemId,
    favorited: true
  }).then((result) => result?.error);
  if (syncError) return NextResponse.json({ error: syncError.message }, { status: 500 });

  return NextResponse.json({ favorite: data });
}

export async function DELETE(request: Request) {
  const { supabase, user } = await getUserAndClient();
  if (!user) return NextResponse.json({ error: "请先登录" }, { status: 401 });

  const url = new URL(request.url);
  const itemType = url.searchParams.get("itemType");
  const itemId = url.searchParams.get("itemId");
  if (!itemType || !itemId) {
    return NextResponse.json({ error: "缺少收藏类型或内容 ID" }, { status: 400 });
  }

  const { error } = await supabase
    .from("favorites")
    .delete()
    .eq("user_id", user.id)
    .eq("item_type", itemType)
    .eq("item_id", itemId);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const syncError = await syncPlannerResultFavoriteFlag({
    supabase,
    userId: user.id,
    itemType,
    itemId,
    favorited: false
  }).then((result) => result?.error);
  if (syncError) return NextResponse.json({ error: syncError.message }, { status: 500 });

  return NextResponse.json({ ok: true });
}
