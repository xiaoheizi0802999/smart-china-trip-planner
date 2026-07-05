import { NextResponse } from "next/server";
import { calculateQuotaState } from "@/lib/quota";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "请先登录" }, { status: 401 });
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "缺少 SUPABASE_SERVICE_ROLE_KEY" }, { status: 500 });
  }

  const { data: existing } = await admin
    .from("profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (existing) {
    const quota = calculateQuotaState({
      vipStatus: existing.vip_status,
      dailyQuota: existing.daily_quota,
      usedQuota: existing.used_quota,
      lastQuotaResetAt: existing.last_quota_reset_at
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

    return NextResponse.json({ profile: existing });
  }

  const { data: profile, error } = await admin
    .from("profiles")
    .insert({
      user_id: user.id,
      nickname: user.email?.split("@")[0] || "旅行者",
      role: "user",
      vip_status: false,
      daily_quota: 3,
      used_quota: 0,
      last_quota_reset_at: new Date().toISOString()
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ profile });
}
