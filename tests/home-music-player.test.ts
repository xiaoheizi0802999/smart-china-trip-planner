import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  defaultHomeMusicTrack,
  homeMusicPlayerConfig,
  homeMusicTracks
} from "@/lib/music";

describe("home music carousel", () => {
  it("ships the requested pure-music playlist in carousel order", () => {
    expect(homeMusicTracks.map((track) => track.title)).toEqual(["Summer", "A Little Story"]);
    expect(homeMusicTracks.every((track) => track.kind === "纯音乐")).toBe(true);
  });

  it("uses deployable public audio paths instead of external copyrighted downloads", () => {
    expect(homeMusicTracks.map((track) => track.src)).toEqual([
      "/audio/summer.mp3",
      "/audio/a-little-story.mp3"
    ]);
  });

  it("defaults to A Little Story in a compact top-right autoplay player", () => {
    expect(defaultHomeMusicTrack.title).toBe("A Little Story");
    expect(homeMusicPlayerConfig).toMatchObject({
      autoPlay: true,
      placement: "top-right-floating",
      variant: "compact"
    });
  });

  it("ships playable local audio assets and avoids autoplay-blocked warning copy", () => {
    for (const track of homeMusicTracks) {
      const filePath = join(process.cwd(), "public", track.src);

      expect(existsSync(filePath)).toBe(true);
      expect(statSync(filePath).size).toBeGreaterThan(1024);
    }

    const playerSource = readFileSync(
      join(process.cwd(), "components/home-music-carousel.tsx"),
      "utf8"
    );

    expect(playerSource).not.toContain("浏览器拦截了自动播放");
  });

  it("lets the pause button keep audio paused", () => {
    const playerSource = readFileSync(
      join(process.cwd(), "components/home-music-carousel.tsx"),
      "utf8"
    );

    expect(playerSource).toContain("useEffect(() => {");
    expect(playerSource).not.toContain("[activeIndex, isPlaying]");
    expect(playerSource).toContain("audio.pause()");
    expect(playerSource).toContain("autoPlay={homeMusicPlayerConfig.autoPlay}");
  });

  it("lets the compact top-right player collapse and expand without stopping music", () => {
    const playerSource = readFileSync(
      join(process.cwd(), "components/home-music-carousel.tsx"),
      "utf8"
    );

    expect(playerSource).toContain("isCompact");
    expect(playerSource).toContain("setIsCompact");
    expect(playerSource).toContain("aria-expanded={!isCompact}");
    expect(playerSource).toContain("Maximize2");
    expect(playerSource).toContain("Minimize2");
    expect(playerSource).toContain("w-16");
  });
});
