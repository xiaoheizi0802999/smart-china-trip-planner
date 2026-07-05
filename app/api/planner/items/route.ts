import { NextResponse } from "next/server";
import { z } from "zod";
import { normalizePlannerItems } from "@/lib/content/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const plannerItemSchema = z.object({
  itemType: z.enum(["city", "scenery", "food", "culture", "entertainment", "featured"]),
  itemId: z.string().uuid(),
  title: z.string().min(1),
  city: z.string().nullable().optional(),
  coverImageUrl: z.string().url().nullable().optional(),
  notes: z.string().max(500).nullable().optional()
});

const prioritySchema = z.object({
  id: z.string().uuid(),
  priority: z.number().int().min(1).max(999)
});

async function getUserAndClient() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  return { supabase, user };
}

export async function GET() {
  const { supabase, user } = await getUserAndClient();
  if (!user) return NextResponse.json({ error: "请先登录" }, { status: 401 });

  const { data, error } = await supabase
    .from("planner_items")
    .select("*")
    .eq("user_id", user.id)
    .order("priority", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ items: normalizePlannerItems(data || []) });
}

export async function POST(request: Request) {
  const { supabase, user } = await getUserAndClient();
  if (!user) return NextResponse.json({ error: "请先登录后再加入 AI 规划" }, { status: 401 });

  const parsed = plannerItemSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "加入规划参数不完整", issues: parsed.error.flatten() }, { status: 400 });
  }

  const { data: existing } = await supabase
    .from("planner_items")
    .select("priority")
    .eq("user_id", user.id)
    .order("priority", { ascending: false })
    .limit(1)
    .maybeSingle();

  const payload = parsed.data;
  const { data, error } = await supabase
    .from("planner_items")
    .upsert(
      {
        user_id: user.id,
        item_type: payload.itemType,
        item_id: payload.itemId,
        title: payload.title,
        city: payload.city || null,
        cover_image_url: payload.coverImageUrl || null,
        notes: payload.notes || null,
        priority: Number(existing?.priority || 0) + 1
      },
      { onConflict: "user_id,item_type,item_id" }
    )
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ item: data });
}

export async function PATCH(request: Request) {
  const { supabase, user } = await getUserAndClient();
  if (!user) return NextResponse.json({ error: "请先登录" }, { status: 401 });

  const parsed = prioritySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "优先级参数不完整", issues: parsed.error.flatten() }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("planner_items")
    .update({ priority: parsed.data.priority })
    .eq("id", parsed.data.id)
    .eq("user_id", user.id)
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ item: data });
}

export async function DELETE(request: Request) {
  const { supabase, user } = await getUserAndClient();
  if (!user) return NextResponse.json({ error: "请先登录" }, { status: 401 });

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "缺少待规划项目 ID" }, { status: 400 });

  const { error } = await supabase.from("planner_items").delete().eq("id", id).eq("user_id", user.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
