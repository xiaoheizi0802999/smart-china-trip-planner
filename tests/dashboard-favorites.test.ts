import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

describe("dashboard favorite planner results", () => {
  it("loads favorite plans from the favorites table before rendering planner result cards", () => {
    const dashboardSource = readFileSync(join(process.cwd(), "app/dashboard/page.tsx"), "utf8");

    expect(dashboardSource).toContain('.from("favorites")');
    expect(dashboardSource).toContain('.eq("item_type", "planner_result")');
    expect(dashboardSource).toContain("favoriteTripIds");
    expect(dashboardSource).toContain("is_favorited: true");
    expect(dashboardSource).not.toContain('.eq("is_favorited", true)');
  });

  it("keeps planner result favorite state in sync when the favorites API changes", () => {
    const favoritesApiSource = readFileSync(join(process.cwd(), "app/api/favorites/route.ts"), "utf8");

    expect(favoritesApiSource).toContain("syncPlannerResultFavoriteFlag");
    expect(favoritesApiSource).toContain("is_favorited: favorited");
    expect(favoritesApiSource).toContain('itemType === "planner_result"');
  });

  it("removes duplicate legacy landing aliases from the production route tree", () => {
    for (const route of ["category", "city", "discover", "nature"]) {
      expect(existsSync(join(process.cwd(), "app", route, "page.tsx"))).toBe(false);
    }
  });
});
