import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const checkoutSchema = z.object({
  planName: z.string().default("中国旅行俱乐部月卡"),
  planType: z.string().default("monthly"),
  price: z.number().default(39)
});

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "请先登录" }, { status: 401 });
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "服务端 Supabase Key 未配置" }, { status: 500 });
  }

  const parsed = checkoutSchema.safeParse(await request.json().catch(() => ({})));
  const payload = parsed.success ? parsed.data : checkoutSchema.parse({});
  const now = new Date();
  const end = new Date(now);
  end.setDate(now.getDate() + 30);

  const { data: order, error: orderError } = await admin
    .from("vip_orders")
    .insert({
      user_id: user.id,
      plan_name: payload.planName,
      plan_type: payload.planType,
      price: payload.price,
      payment_status: "paid",
      payment_method: "mock",
      is_mock_payment: true
    })
    .select("*")
    .single();

  if (orderError) {
    return NextResponse.json({ error: orderError.message }, { status: 500 });
  }

  const { data: profile, error: profileError } = await admin
    .from("profiles")
    .update({
      vip_status: true,
      vip_start_at: now.toISOString(),
      vip_end_at: end.toISOString(),
      daily_quota: 20,
      used_quota: 0,
      last_quota_reset_at: now.toISOString()
    })
    .eq("user_id", user.id)
    .select("*")
    .single();

  if (profileError) {
    return NextResponse.json({ error: profileError.message }, { status: 500 });
  }

  return NextResponse.json({ order, profile });
}
