"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Save } from "lucide-react";
import { toast } from "sonner";
import { preferenceOptions } from "@/lib/data";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { UserProfile } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProfileForm({
  profile,
  initialTags = []
}: {
  profile: UserProfile;
  initialTags?: string[];
}) {
  const router = useRouter();
  const supabase = createSupabaseBrowserClient();
  const [nickname, setNickname] = useState(profile.nickname || "");
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url || "");
  const [tags, setTags] = useState(initialTags);

  function toggleTag(tag: string) {
    setTags((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]
    );
  }

  async function saveProfile() {
    const { error } = await supabase
      .from("profiles")
      .update({ nickname, avatar_url: avatarUrl || null })
      .eq("user_id", profile.user_id);

    if (error) {
      toast.error(error.message);
      return;
    }

    await supabase.from("user_preferences").upsert({
      user_id: profile.user_id,
      preferred_tags: tags,
      updated_at: new Date().toISOString()
    });

    toast.success("个人资料已保存");
    router.refresh();
  }

  async function signOut() {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <div className="soft-border rounded-lg bg-rice p-6 shadow-soft">
      <div className="grid gap-5 md:grid-cols-2">
        <label>
          <span className="mb-2 block text-sm font-medium text-soot">昵称</span>
          <input
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
            className="focus-ring w-full rounded-lg border border-soot/12 bg-white px-4 py-3 text-sm"
          />
        </label>
        <label>
          <span className="mb-2 block text-sm font-medium text-soot">头像 URL</span>
          <input
            value={avatarUrl}
            onChange={(event) => setAvatarUrl(event.target.value)}
            className="focus-ring w-full rounded-lg border border-soot/12 bg-white px-4 py-3 text-sm"
            placeholder="https://..."
          />
        </label>
      </div>
      <div className="mt-7">
        <p className="mb-3 text-sm font-medium text-soot">常用旅行偏好</p>
        <div className="flex flex-wrap gap-2">
          {preferenceOptions.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTag(tag)}
              className={cn(
                "focus-ring rounded-full border px-4 py-2 text-sm transition",
                tags.includes(tag)
                  ? "border-bamboo bg-bamboo text-white"
                  : "border-soot/12 bg-white hover:bg-porcelain"
              )}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={saveProfile}
          className="focus-ring inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm text-rice transition hover:bg-moss"
        >
          <Save className="h-4 w-4" />
          保存资料
        </button>
        <button
          type="button"
          onClick={signOut}
          className="focus-ring inline-flex items-center gap-2 rounded-full border border-soot/12 px-5 py-3 text-sm text-soot transition hover:bg-white"
        >
          <LogOut className="h-4 w-4" />
          退出登录
        </button>
      </div>
    </div>
  );
}
