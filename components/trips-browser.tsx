"use client";

import { useState } from "react";
import { Heart, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { TripCard } from "@/components/trip-card";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { PlannerResultRow } from "@/lib/types";

export function TripsBrowser({
  initialTrips,
  onlyFavorites = false
}: {
  initialTrips: PlannerResultRow[];
  onlyFavorites?: boolean;
}) {
  const [trips, setTrips] = useState(initialTrips);
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("全部");
  const [sort, setSort] = useState("newest");
  const supabase = createSupabaseBrowserClient();

  const cities = [
    "全部",
    ...Array.from(new Set(trips.flatMap((trip) => trip.ai_result.dailyRoutes.map((day) => day.city))))
  ];

  const filtered = trips
    .filter((trip) => (onlyFavorites ? trip.is_favorited : true))
    .filter(
      (trip) =>
        trip.title.includes(query) ||
        trip.ai_result.overview.includes(query) ||
        trip.ai_result.dailyRoutes.map((day) => day.city).join(" ").includes(query)
    )
    .filter((trip) =>
      city === "全部" ? true : trip.ai_result.dailyRoutes.some((day) => day.city === city)
    )
    .toSorted((a, b) =>
      sort === "newest"
        ? new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        : new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );

  async function toggleFavorite(trip: PlannerResultRow) {
    const next = !trip.is_favorited;
    const { error } = await supabase
      .from("planner_results")
      .update({ is_favorited: next })
      .eq("id", trip.id);

    if (error) {
      toast.error(error.message);
      return;
    }

    if (next) {
      await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemType: "planner_result",
          itemId: trip.id,
          title: trip.title,
          coverImageUrl: null
        })
      });
    } else {
      await fetch(`/api/favorites?itemType=planner_result&itemId=${trip.id}`, { method: "DELETE" });
    }

    setTrips((current) =>
      current.map((item) => (item.id === trip.id ? { ...item, is_favorited: next } : item))
    );
    toast.success(next ? "已收藏" : "已取消收藏");
  }

  async function deleteTrip(trip: PlannerResultRow) {
    const { error } = await supabase.from("planner_results").delete().eq("id", trip.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    setTrips((current) => current.filter((item) => item.id !== trip.id));
    toast.success("规划已删除");
  }

  return (
    <div className="space-y-8">
      <div className="soft-border grid gap-4 rounded-lg bg-rice p-4 md:grid-cols-[1fr_180px_160px]">
        <label className="flex items-center gap-3 rounded-lg bg-white px-4 py-3">
          <Search className="h-4 w-4 text-soot/45" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full bg-transparent text-sm outline-none"
            placeholder="搜索标题或城市"
          />
        </label>
        <select
          value={city}
          onChange={(event) => setCity(event.target.value)}
          className="focus-ring rounded-lg border border-soot/12 bg-white px-4 py-3 text-sm"
        >
          {cities.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="focus-ring rounded-lg border border-soot/12 bg-white px-4 py-3 text-sm"
        >
          <option value="newest">最新优先</option>
          <option value="oldest">最早优先</option>
        </select>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((trip) => (
          <TripCard
            key={trip.id}
            trip={trip}
            actions={
              <div className="flex gap-2">
                <button
                  onClick={() => toggleFavorite(trip)}
                  className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-soot/12 px-3 py-2 text-sm transition hover:bg-white"
                >
                  <Heart className="h-4 w-4" />
                  {trip.is_favorited ? "取消收藏" : "收藏"}
                </button>
                <button
                  onClick={() => deleteTrip(trip)}
                  className="focus-ring inline-flex items-center justify-center rounded-full border border-soot/12 px-3 py-2 text-wine transition hover:bg-white"
                  aria-label="删除规划"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            }
          />
        ))}
      </div>
      {filtered.length === 0 ? (
        <div className="soft-border rounded-lg bg-white/70 p-10 text-center text-sm text-soot/68">
          还没有符合条件的规划。
        </div>
      ) : null}
    </div>
  );
}
