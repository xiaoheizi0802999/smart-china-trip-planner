import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  contentTypeConfigs,
  createContentFilters,
  getPrimaryNavigation,
  normalizePlannerItems
} from "@/lib/content/config";

describe("real content platform configuration", () => {
  it("uses independent production routes for every top-level navigation entry", () => {
    expect(getPrimaryNavigation().map((item) => item.href)).toEqual([
      "/",
      "/cities",
      "/scenery",
      "/food",
      "/culture",
      "/entertainment",
      "/featured",
      "/planner"
    ]);
  });

  it("maps every content page to a Supabase table and detail route", () => {
    expect(contentTypeConfigs.map((item) => [item.type, item.table, item.basePath])).toEqual([
      ["city", "cities", "/cities"],
      ["scenery", "scenery", "/scenery"],
      ["food", "foods", "/food"],
      ["culture", "cultures", "/culture"],
      ["entertainment", "entertainments", "/entertainment"],
      ["featured", "featured_topics", "/featured"]
    ]);
  });

  it("normalizes search params into real content filters", () => {
    const filters = createContentFilters({
      q: "夜市",
      city: "成都",
      category: "美食",
      budget: "中等",
      days: "3",
      audience: "朋友",
      season: "秋季",
      tag: "City Walk"
    });

    expect(filters).toEqual({
      query: "夜市",
      city: "成都",
      category: "美食",
      budget: "中等",
      days: 3,
      audience: "朋友",
      season: "秋季",
      tag: "City Walk"
    });
  });

  it("keeps planner items stable and priority sorted", () => {
    const items = normalizePlannerItems([
      { id: "b", priority: 2, title: "夜游锦江" },
      { id: "a", priority: 1, title: "成都" }
    ]);

    expect(items.map((item) => item.title)).toEqual(["成都", "夜游锦江"]);
  });

  it("ships SQL for public content, user favorites, planner inputs/results, and planner items", () => {
    const sql = readFileSync(join(process.cwd(), "supabase", "schema.sql"), "utf8");

    for (const table of [
      "profiles",
      "cities",
      "scenery",
      "foods",
      "cultures",
      "entertainments",
      "featured_topics",
      "favorites",
      "planner_inputs",
      "planner_results",
      "planner_items"
    ]) {
      expect(sql).toContain(`public.${table}`);
    }

    expect(sql).toContain("enable row level security");
    expect(sql).toContain("auth.uid()");
  });

  it("keeps content cards visually aligned with fixed media and bottom actions", () => {
    const cardSource = readFileSync(
      join(process.cwd(), "components", "content", "content-card.tsx"),
      "utf8"
    );

    expect(cardSource).toContain("flex h-full flex-col");
    expect(cardSource).toContain("aspect-[16/10]");
    expect(cardSource).toContain("object-center");
    expect(cardSource).toContain("min-h-[5.25rem]");
    expect(cardSource).toContain("mt-auto");
  });
});
