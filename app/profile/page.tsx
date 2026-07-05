import { PageHero } from "@/components/page-hero";
import { ProfileForm } from "@/components/profile-form";
import { QuotaBadge } from "@/components/quota-badge";
import { requireUser } from "@/lib/auth";
import { pageHeroImages } from "@/lib/data";
import { calculateQuotaState } from "@/lib/quota";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { UserProfile } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await requireUser();
  const supabase = await createSupabaseServerClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle<UserProfile>();
  const { data: preferences } = await supabase
    .from("user_preferences")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!profile) {
    return (
      <main className="min-h-screen bg-rice">
        <PageHero
          eyebrow="Profile"
          title="请重新登录以初始化用户资料"
          image={pageHeroImages.dashboard}
          compact
        />
      </main>
    );
  }

  const quota = calculateQuotaState({
    vipStatus: profile.vip_status,
    dailyQuota: profile.daily_quota,
    usedQuota: profile.used_quota,
    lastQuotaResetAt: profile.last_quota_reset_at
  });

  return (
    <main className="min-h-screen bg-rice">
      <PageHero
        eyebrow="Profile"
        title="个人中心"
        description={`${user.email} · ${profile.vip_status ? `VIP 到期 ${formatDate(profile.vip_end_at)}` : "普通用户"}`}
        image={pageHeroImages.dashboard}
      >
        <QuotaBadge vip={profile.vip_status} remaining={quota.remainingQuota} total={quota.dailyQuota} />
      </PageHero>
      <section className="container-shell py-20">
        <ProfileForm profile={profile} initialTags={(preferences?.preferred_tags || []) as string[]} />
      </section>
    </main>
  );
}
