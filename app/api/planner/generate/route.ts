import { NextResponse } from "next/server";
import { z } from "zod";
import { generateTravelPlan } from "@/lib/deepseek";
import { canConsumeQuota, calculateQuotaState, consumeQuota } from "@/lib/quota";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const plannerSchema = z.object({
  totalDays: z.number().int().min(1).max(30),
  cities: z.array(z.string().min(1)).min(1).max(8),
  cityDayAllocation: z.record(z.string(), z.number().int().min(1).max(30)),
  preferences: z
    .array(
      z.enum([
        "美食",
        "景点",
        "打卡拍照",
        "游乐项目",
        "博物馆",
        "夜景",
        "City Walk",
        "购物",
        "亲子",
        "自然风光",
        "历史文化"
      ])
    )
    .min(1),
  pace: z.enum(["轻松", "适中", "紧凑"]),
  budget: z.enum(["经济", "中等", "高品质"]),
  extraRequirements: z.string().max(1000).optional()
});

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "请先登录后再生成行程" }, { status: 401 });
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "服务端 Supabase Key 未配置" }, { status: 500 });
  }

  const parsed = plannerSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "表单信息不完整", issues: parsed.error.flatten() }, { status: 400 });
  }

  const payload = parsed.data;
  const allocatedDays = Object.values(payload.cityDayAllocation).reduce((sum, day) => sum + day, 0);
  if (allocatedDays !== payload.totalDays) {
    return NextResponse.json({ error: "城市天数分配需要等于旅行总天数" }, { status: 400 });
  }

  const { data: profile } = await admin
    .from("profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!profile) {
    return NextResponse.json({ error: "用户资料不存在，请重新登录" }, { status: 404 });
  }

  const quota = calculateQuotaState({
    vipStatus: Boolean(profile.vip_status),
    dailyQuota: profile.daily_quota,
    usedQuota: profile.used_quota,
    lastQuotaResetAt: profile.last_quota_reset_at
  });

  if (quota.shouldPersistReset) {
    await admin
      .from("profiles")
      .update({
        daily_quota: quota.dailyQuota,
        used_quota: quota.usedQuota,
        last_quota_reset_at: quota.resetAt.toISOString()
      })
      .eq("user_id", user.id);
  }

  if (!canConsumeQuota(quota)) {
    return NextResponse.json(
      { error: "今日 AI 规划次数已用完", remainingQuota: 0, upgradeRequired: true },
      { status: 402 }
    );
  }

  const { data: plannerItems } = await admin
    .from("planner_items")
    .select("id,item_type,item_id,title,city,priority")
    .eq("user_id", user.id)
    .order("priority", { ascending: true });

  const sourceItems = (plannerItems || []).map((item) => ({
    id: item.id,
    item_type: item.item_type,
    item_id: item.item_id,
    title: item.title,
    city: item.city,
    priority: item.priority
  }));

  const { data: plannerInput, error: inputError } = await admin
    .from("planner_inputs")
    .insert({
      user_id: user.id,
      total_days: payload.totalDays,
      cities: payload.cities,
      city_day_allocation: payload.cityDayAllocation,
      preferences: payload.preferences,
      pace: payload.pace,
      budget: payload.budget,
      extra_requirements: payload.extraRequirements || null,
      source_items: sourceItems
    })
    .select("*")
    .single();

  if (inputError) {
    return NextResponse.json({ error: inputError.message }, { status: 500 });
  }

  let aiResult;
  try {
    aiResult = await generateTravelPlan(
      payload,
      sourceItems.map((item) => `${item.title}${item.city ? `（${item.city}）` : ""}`)
    );
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "AI 生成失败，请稍后重试" },
      { status: 502 }
    );
  }

  const updatedQuota = consumeQuota(quota);

  const { data: plan, error: planError } = await admin
    .from("planner_results")
    .insert({
      user_id: user.id,
      input_id: plannerInput.id,
      title: aiResult.title,
      summary: aiResult.overview,
      ai_result: aiResult,
      status: "saved",
      is_favorited: false
    })
    .select("*")
    .single();

  if (planError) {
    return NextResponse.json({ error: planError.message }, { status: 500 });
  }

  await admin.from("generation_history").insert({
    user_id: user.id,
    request_payload: { ...payload, sourceItems },
    result_payload: aiResult,
    quota_cost: 1
  });

  await admin
    .from("profiles")
    .update({
      daily_quota: updatedQuota.dailyQuota,
      used_quota: updatedQuota.usedQuota,
      last_quota_reset_at: quota.resetAt.toISOString()
    })
    .eq("user_id", user.id);

  return NextResponse.json({
    plan,
    aiResult,
    remainingQuota: updatedQuota.remainingQuota
  });
}
