"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { FavoriteRow } from "@/lib/content/types";

const typeLabels: Record<string, string> = {
  city: "城市",
  scenery: "风景",
  food: "美食",
  culture: "人文",
  entertainment: "娱乐",
  featured: "精选",
  planner_result: "AI 规划"
};

const typePaths: Record<string, string> = {
  city: "/cities",
  scenery: "/scenery",
  food: "/food",
  culture: "/culture",
  entertainment: "/entertainment",
  featured: "/featured"
};

function favoriteHref(item: FavoriteRow) {
  if (item.item_type === "planner_result") return `/trips/${item.item_id}`;
  const basePath = typePaths[item.item_type];
  return item.item_slug ? `${basePath}/${item.item_slug}` : basePath;
}

export function FavoritesList({ initialFavorites }: { initialFavorites: FavoriteRow[] }) {
  const [favorites, setFavorites] = useState(initialFavorites);

  async function removeFavorite(item: FavoriteRow) {
    const response = await fetch(`/api/favorites?itemType=${item.item_type}&itemId=${item.item_id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      toast.error(data.error || "取消收藏失败");
      return;
    }

    setFavorites((current) => current.filter((favorite) => favorite.id !== item.id));
    toast.success("已取消收藏");
  }

  if (favorites.length === 0) {
    return (
      <div className="soft-border rounded-lg bg-white/70 p-10 text-center text-sm text-soot/68">
        还没有收藏内容。你可以在城市、风景、美食、人文、娱乐、精选和 AI 规划详情里收藏。
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {favorites.map((item) => (
        <article key={item.id} className="overflow-hidden rounded-lg bg-rice shadow-soft">
          <Link href={favoriteHref(item)} className="block">
            <div className="relative aspect-[16/10] bg-ink">
              {item.cover_image_url ? (
                <Image
                  src={item.cover_image_url}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-ink text-rice/62">
                  AI Journey
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/72 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-rice/90 px-3 py-1 text-xs text-ink">
                {typeLabels[item.item_type]}
              </span>
              <h2 className="absolute bottom-4 left-4 right-4 font-serif text-2xl font-semibold text-rice">
                {item.title}
              </h2>
            </div>
          </Link>
          <div className="p-5">
            <button
              onClick={() => removeFavorite(item)}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-soot/12 px-4 py-2 text-sm text-wine transition hover:bg-white"
            >
              <Trash2 className="h-4 w-4" />
              取消收藏
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
