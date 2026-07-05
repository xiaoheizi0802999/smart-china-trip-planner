"use client";

import { Heart, PlusCircle } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import type { ContentType } from "@/lib/content/config";
import { cn } from "@/lib/utils";

export function ContentActions({
  itemType,
  itemId,
  itemSlug,
  title,
  city,
  coverImageUrl,
  initialFavorited = false,
  compact = false
}: {
  itemType: ContentType;
  itemId: string;
  itemSlug?: string | null;
  title: string;
  city?: string | null;
  coverImageUrl?: string | null;
  initialFavorited?: boolean;
  compact?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [favorited, setFavorited] = useState(initialFavorited);
  const [busy, setBusy] = useState<"favorite" | "planner" | null>(null);

  function goLogin() {
    router.push(`/login?next=${encodeURIComponent(pathname)}`);
  }

  async function toggleFavorite() {
    setBusy("favorite");
    const response = await fetch(
      favorited ? `/api/favorites?itemType=${itemType}&itemId=${itemId}` : "/api/favorites",
      {
        method: favorited ? "DELETE" : "POST",
        headers: favorited ? undefined : { "Content-Type": "application/json" },
        body: favorited
          ? undefined
          : JSON.stringify({
              itemType,
              itemId,
              itemSlug,
              title,
              coverImageUrl
            })
      }
    );
    setBusy(null);

    if (response.status === 401) {
      toast.message("登录后可以保存收藏");
      goLogin();
      return;
    }
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      toast.error(data.error || "收藏操作失败，请重试");
      return;
    }

    setFavorited((value) => !value);
    toast.success(favorited ? "已取消收藏" : "已加入我的收藏");
    router.refresh();
  }

  async function addToPlanner() {
    setBusy("planner");
    const response = await fetch("/api/planner/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        itemType,
        itemId,
        title,
        city,
        coverImageUrl
      })
    });
    setBusy(null);

    if (response.status === 401) {
      toast.message("登录后可以加入 AI 规划");
      goLogin();
      return;
    }
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      toast.error(data.error || "加入 AI 规划失败，请重试");
      return;
    }

    toast.success("已加入 AI 规划待选列表");
    router.refresh();
  }

  return (
    <div className={cn("flex flex-wrap gap-3", compact && "gap-2")}>
      <button
        type="button"
        onClick={toggleFavorite}
        disabled={busy === "favorite"}
        className={cn(
          "focus-ring inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm transition disabled:opacity-60",
          favorited
            ? "border-wine bg-wine text-white"
            : "border-soot/12 bg-white/78 text-soot hover:bg-white"
        )}
      >
        <Heart className={cn("h-4 w-4", favorited && "fill-current")} />
        {favorited ? "已收藏" : "收藏"}
      </button>
      <button
        type="button"
        onClick={addToPlanner}
        disabled={busy === "planner"}
        className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-rice transition hover:-translate-y-0.5 hover:bg-moss disabled:opacity-60"
      >
        <PlusCircle className="h-4 w-4" />
        加入 AI 规划
      </button>
    </div>
  );
}
