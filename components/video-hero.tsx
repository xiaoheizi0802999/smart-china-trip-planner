"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { heroFilmSlides } from "@/lib/data";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

function formatBeijingTime(date: Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(date);
}

export function VideoHero() {
  const [active, setActive] = useState(0);
  const [beijingTime, setBeijingTime] = useState(() => formatBeijingTime(new Date()));
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const slide = heroFilmSlides[active];

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === active) {
        video.currentTime = 0;
        void video.play().catch(() => undefined);
        return;
      }
      video.pause();
      video.currentTime = 0;
    });
  }, [active]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setBeijingTime(formatBeijingTime(new Date()));
    }, 30000);

    return () => window.clearInterval(interval);
  }, []);

  useGSAP(
    () => {
      gsap.from(".hero-copy > *", {
        autoAlpha: 0,
        y: 34,
        duration: 1.08,
        stagger: 0.16,
        ease: "power3.out"
      });
    },
    { scope: containerRef }
  );

  useGSAP(
    (context, contextSafe) => {
      const container = containerRef.current;
      const media = mediaRef.current;
      if (!container || !media || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const xTo = gsap.quickTo(media, "x", { duration: 0.9, ease: "power3.out" });
      const yTo = gsap.quickTo(media, "y", { duration: 0.9, ease: "power3.out" });
      const scaleXTo = gsap.quickTo(media, "scaleX", { duration: 1.1, ease: "power3.out" });
      const scaleYTo = gsap.quickTo(media, "scaleY", { duration: 1.1, ease: "power3.out" });
      const safe = contextSafe ?? (<T extends (...args: never[]) => void>(fn: T) => fn);

      const onMove = safe((event: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        xTo(x * 18);
        yTo(y * 12);
        scaleXTo(1.035);
        scaleYTo(1.035);
      });
      const onLeave = safe(() => {
        xTo(0);
        yTo(0);
        scaleXTo(1);
        scaleYTo(1);
      });

      container.addEventListener("mousemove", onMove);
      container.addEventListener("mouseleave", onLeave);

      return () => {
        container.removeEventListener("mousemove", onMove);
        container.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: containerRef }
  );

  function selectSlide(index: number) {
    setActive(index);
  }

  function handleVideoEnded(index: number) {
    if (index !== active) return;
    setActive((current) => (current + 1) % heroFilmSlides.length);
  }

  function handleVideoProgress(index: number, currentTime: number) {
    const maxDuration = heroFilmSlides[index]?.maxDurationSeconds;
    if (index !== active || !maxDuration || currentTime < maxDuration) return;

    videoRefs.current[index]?.pause();
    setActive((current) => (current === index ? (current + 1) % heroFilmSlides.length : current));
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-ink text-rice"
      aria-label="旅行影像首页"
    >
      <div ref={mediaRef} className="pointer-events-none absolute inset-0 will-change-transform">
        {heroFilmSlides.map((item, index) => (
          <video
            key={item.video}
            ref={(element) => {
              videoRefs.current[index] = element;
            }}
            className={cn(
              "absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-1000 ease-out",
              index === active ? "opacity-100" : "opacity-0"
            )}
            autoPlay={index === 0}
            controls={false}
            disablePictureInPicture
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            onEnded={() => handleVideoEnded(index)}
            onTimeUpdate={(event) => handleVideoProgress(index, event.currentTarget.currentTime)}
          >
            <source src={item.video} type="video/mp4" />
          </video>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink/88 via-ink/46 to-ink/38" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/36 via-transparent to-ink/92" />
      <div className="absolute inset-0 shadow-[inset_0_0_170px_rgba(0,0,0,0.58)]" />

      <div className="container-shell relative z-10 flex min-h-screen flex-col justify-end pb-24 pt-32">
        <div className="hero-copy max-w-5xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-rice/62">
            China Vista · 视界中国
          </p>
          <h1 className="font-serif text-5xl font-semibold leading-tight text-rice md:text-7xl">
            看见风景，看见城市，
            <span className="block">看见旅途中真实的中国</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-rice/74 md:text-lg">
            汇集自然风景、中国城市氛围、街景夜景、高铁地铁、人文与美食影像，
            带来更具沉浸感的旅行观看体验。
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/cities"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:-translate-y-1 hover:bg-rice hover:shadow-soft"
            >
              立即探索
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/featured"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-rice/34 bg-white/8 px-6 py-3 text-sm font-semibold text-rice backdrop-blur transition hover:-translate-y-1 hover:bg-white/14"
            >
              观看精选
            </Link>
            <Link
              href="/planner"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold/12 px-6 py-3 text-sm font-semibold text-gold backdrop-blur transition hover:-translate-y-1 hover:bg-gold hover:text-ink"
            >
              AI 规划旅行
            </Link>
          </div>
          <div className="mt-10 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-rice/54">
              北京时间 {beijingTime} · {slide.duration}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-rice">{slide.title}</h2>
            <p className="mt-2 text-sm leading-6 text-rice/62">{slide.location}</p>
          </div>
        </div>

        <div className="mt-12 flex items-center gap-3">
          <span className="text-xs uppercase tracking-[0.22em] text-rice/44">
            播完切换
          </span>
          <div className="flex items-center gap-3">
            {heroFilmSlides.map((item, index) => (
              <button
                key={item.title}
                onClick={() => selectSlide(index)}
                className={cn(
                  "h-2.5 rounded-full transition",
                  index === active ? "w-8 bg-gold" : "w-2.5 bg-rice/45 hover:bg-rice"
                )}
                aria-label={`切换到 ${item.title}`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.24em] text-rice/46 md:flex">
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </div>
    </section>
  );
}
