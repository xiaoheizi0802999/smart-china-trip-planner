import { describe, expect, it } from "vitest";
import { getMetroCities, planMetroRoute } from "@/lib/metro";

describe("metro routing helper", () => {
  it("lists supported guide cities in Chinese and English", () => {
    const beijing = getMetroCities().find((city) => city.cityNameZh === "北京");

    expect(beijing?.cityNameEn).toBe("Beijing");
  });

  it("returns a direct route when two stations are on the same line", () => {
    const route = planMetroRoute("上海", "人民广场", "南京东路");

    expect(route.summary).toContain("无需换乘");
    expect(route.steps).toHaveLength(3);
    expect(route.steps[0]).toContain("人民广场");
    expect(route.steps[2]).toContain("南京东路");
  });

  it("returns a one-transfer route when stations need line changes", () => {
    const route = planMetroRoute("北京", "前门", "国贸");

    expect(route.summary).toContain("换乘");
    expect(route.steps.some((step) => step.includes("建国门"))).toBe(true);
  });
});
