import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  aiPlanningFeature,
  featuredVideos,
  filmCategories,
  filmNavigation,
  heroFilmSlides
} from "@/lib/data";

describe("travel video catalog content", () => {
  it("keeps AI travel planning available from the main film navigation", () => {
    expect(filmNavigation.some((item) => item.href === "/planner")).toBe(true);
    expect(aiPlanningFeature.href).toBe("/planner");
  });

  it("includes the core cinematic travel video categories", () => {
    const categoryNames = filmCategories.map((category) => category.title);

    expect(categoryNames).toContain("自然风景");
    expect(categoryNames).toContain("中国城市");
    expect(categoryNames).toContain("高铁地铁");
    expect(categoryNames).toContain("美食人文");
  });

  it("provides editorial featured videos with duration and location metadata", () => {
    expect(featuredVideos.length).toBeGreaterThanOrEqual(6);
    expect(featuredVideos.every((video) => video.duration && video.location)).toBe(true);
  });

  it("keeps the hero away from globe, space, or digital earth visual direction", () => {
    const bannedWords = ["地球", "星球", "宇宙", "太空", "数字地球"];
    const heroText = heroFilmSlides
      .map((slide) => `${slide.title} ${slide.subtitle} ${slide.location} ${slide.video} ${slide.poster}`)
      .join(" ");

    expect(heroText).not.toContain("3129957");
    for (const word of bannedWords) {
      expect(heroText).not.toContain(word);
    }
  });

  it("uses three distinct dynamic videos", () => {
    const videoUrls = heroFilmSlides.map((slide) => slide.video);

    expect(videoUrls).toHaveLength(3);
    expect(new Set(videoUrls).size).toBe(3);
    expect(videoUrls.every((url) => url.endsWith(".mp4"))).toBe(true);
  });

  it("caps the first hero video at fifteen seconds before moving to the next film", () => {
    const heroSource = readFileSync(join(process.cwd(), "components/video-hero.tsx"), "utf8");

    expect(heroFilmSlides[0].maxDurationSeconds).toBe(15);
    expect(heroSource).toContain("onTimeUpdate");
    expect(heroSource).toContain("handleVideoProgress");
  });

  it("keeps the home music window while removing hero preview and media controls", () => {
    const pageSource = readFileSync(join(process.cwd(), "app/page.tsx"), "utf8");
    const heroSource = readFileSync(join(process.cwd(), "components/video-hero.tsx"), "utf8");

    expect(pageSource).toContain("HomeMusicCarousel");
    expect(heroSource).not.toContain("当前精选");
    expect(heroSource).not.toContain("Volume2");
    expect(heroSource).not.toContain("VolumeX");
    expect(heroSource).not.toContain("togglePlay");
    expect(heroSource).not.toContain("toggleMuted");
    expect(heroSource).not.toContain("hero-panel");
  });

  it("keeps hero videos mounted for smooth cross-fade switching", () => {
    const heroSource = readFileSync(join(process.cwd(), "components/video-hero.tsx"), "utf8");

    expect(heroSource).toContain("heroFilmSlides.map");
    expect(heroSource).toContain("Asia/Shanghai");
    expect(heroSource).toContain("onEnded");
    expect(heroSource).not.toContain("setInterval(() => {\n      setActive");
    expect(heroSource).not.toContain("heroSlideIntervalMs");
    expect(heroSource).not.toContain("key={slide.video}");
    expect(heroSource).not.toContain("poster={slide.poster}");
    expect(heroSource).not.toContain("loop");
  });

  it("prevents mobile taps on background hero video from pausing playback", () => {
    const heroSource = readFileSync(join(process.cwd(), "components/video-hero.tsx"), "utf8");

    expect(heroSource).toContain("pointer-events-none");
    expect(heroSource).toContain("disablePictureInPicture");
    expect(heroSource).toContain("controls={false}");
  });
});
