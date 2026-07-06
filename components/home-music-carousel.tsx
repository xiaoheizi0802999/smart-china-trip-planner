"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Maximize2,
  Minimize2,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward
} from "lucide-react";
import {
  defaultHomeMusicTrackIndex,
  homeMusicPlayerConfig,
  homeMusicTracks
} from "@/lib/music";
import { cn } from "@/lib/utils";

function formatTime(value: number) {
  if (!Number.isFinite(value) || value <= 0) return "0:00";
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function HomeMusicCarousel() {
  const [activeIndex, setActiveIndex] = useState(defaultHomeMusicTrackIndex);
  const [isPlaying, setIsPlaying] = useState<boolean>(homeMusicPlayerConfig.autoPlay);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const wantsPlaybackRef = useRef<boolean>(homeMusicPlayerConfig.autoPlay);

  const activeTrack = homeMusicTracks[activeIndex];
  const progress = useMemo(() => {
    if (!duration) return 0;
    return Math.min(100, Math.max(0, (currentTime / duration) * 100));
  }, [currentTime, duration]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    setCurrentTime(0);
    setDuration(0);
    audio.load();

    if (wantsPlaybackRef.current) {
      void audio.play().catch(() => {
        wantsPlaybackRef.current = false;
        setIsPlaying(false);
        setMessage(null);
      });
    } else {
      audio.pause();
    }
  }, [activeIndex]);

  function selectTrack(index: number) {
    wantsPlaybackRef.current = true;
    setActiveIndex(index);
    setIsPlaying(true);
  }

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    setMessage(null);
    if (audio.paused) {
      try {
        wantsPlaybackRef.current = true;
        await audio.play();
        setIsPlaying(true);
      } catch {
        wantsPlaybackRef.current = false;
        setIsPlaying(false);
        setMessage("请确认已放入授权音频文件，或再次点击播放。");
      }
    } else {
      wantsPlaybackRef.current = false;
      audio.pause();
      setIsPlaying(false);
    }
  }

  function goToPrevious() {
    wantsPlaybackRef.current = true;
    setActiveIndex((index) => (index - 1 + homeMusicTracks.length) % homeMusicTracks.length);
    setIsPlaying(true);
  }

  function goToNext() {
    wantsPlaybackRef.current = true;
    setActiveIndex((index) => (index + 1) % homeMusicTracks.length);
    setIsPlaying(true);
  }

  function seek(value: number) {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const nextTime = (value / 100) * duration;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }

  return (
    <motion.aside
      layout
      className={cn(
        "fixed right-3 top-20 z-50 text-rice md:right-6 md:top-24",
        isCompact ? "w-16" : "w-[min(18rem,calc(100vw-1.5rem))]"
      )}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      aria-label="首页纯音乐迷你播放器"
    >
      <audio
        ref={audioRef}
        autoPlay={homeMusicPlayerConfig.autoPlay}
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={goToNext}
        onError={() => {
          setIsPlaying(false);
          setMessage(`请将授权音频放入 public${activeTrack.src}。`);
        }}
      >
        <source src={activeTrack.src} type="audio/mpeg" />
      </audio>

      <div
        className={cn(
          "soft-border overflow-hidden bg-ink/72 shadow-soft backdrop-blur-2xl",
          isCompact ? "rounded-full" : "rounded-lg"
        )}
      >
        {isCompact ? (
          <div className="flex flex-col items-center gap-2 p-2">
            <button
              type="button"
              onClick={togglePlay}
              className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold text-ink transition hover:-translate-y-0.5 hover:bg-rice"
              aria-label={isPlaying ? "暂停音乐" : "播放音乐"}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setIsCompact(false)}
              className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full text-rice/72 transition hover:bg-rice/10 hover:text-rice"
              aria-label="放大音乐播放器"
              aria-expanded={!isCompact}
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-3 border-b border-rice/10 px-3 py-2.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
                  <Music2 className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11px] uppercase tracking-[0.18em] text-rice/48">
                    Soundtrack
                  </p>
                  <h2 className="truncate font-serif text-lg font-semibold leading-tight">
                    {activeTrack.title}
                  </h2>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={goToPrevious}
                  className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full text-rice/72 transition hover:bg-rice/10 hover:text-rice"
                  aria-label="上一首"
                >
                  <SkipBack className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold text-ink transition hover:-translate-y-0.5 hover:bg-rice"
                  aria-label={isPlaying ? "暂停音乐" : "播放音乐"}
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full text-rice/72 transition hover:bg-rice/10 hover:text-rice"
                  aria-label="下一首"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsCompact(true)}
                  className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full text-rice/72 transition hover:bg-rice/10 hover:text-rice"
                  aria-label="缩小音乐播放器"
                  aria-expanded={!isCompact}
                >
                  <Minimize2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="px-3 pb-3 pt-2">
              <div className="flex items-center justify-between gap-3 text-[11px] text-rice/46">
                <span>{activeTrack.kind}</span>
                <span>
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>
              <input
                aria-label="音乐播放进度"
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={(event) => seek(Number(event.currentTarget.value))}
                className="mt-2 h-1 w-full cursor-pointer accent-gold"
              />

              <div className="mt-2 flex gap-1.5">
                {homeMusicTracks.map((track, index) => (
                  <button
                    key={track.title}
                    type="button"
                    onClick={() => selectTrack(index)}
                    className={cn(
                      "focus-ring min-w-0 flex-1 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition",
                      activeIndex === index
                        ? "border-gold bg-gold text-ink"
                        : "border-rice/14 text-rice/58 hover:bg-rice/10 hover:text-rice"
                    )}
                  >
                    <span className="block truncate">{track.title}</span>
                  </button>
                ))}
              </div>

              {message ? (
                <p className="mt-2 flex items-start gap-1.5 rounded-md bg-rice/8 px-2.5 py-2 text-xs leading-5 text-rice/70">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                  {message}
                </p>
              ) : null}
            </div>
          </>
        )}
      </div>
    </motion.aside>
  );
}
