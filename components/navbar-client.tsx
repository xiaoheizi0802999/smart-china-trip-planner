"use client";

import Link from "next/link";
import { Menu, Search, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { PrimaryNavigationItem } from "@/lib/content/config";
import { cn } from "@/lib/utils";

export function NavbarClient({
  navItems,
  userLabel,
  userHref,
  isAdmin
}: {
  navItems: PrimaryNavigationItem[];
  userLabel: string;
  userHref: string;
  isAdmin?: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 text-rice transition duration-500",
        scrolled ? "bg-ink/82 shadow-soft backdrop-blur-2xl" : "bg-transparent"
      )}
    >
      <div className="container-shell flex h-20 items-center justify-between gap-5">
        <Link href="/" className="group leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
          <span className="block font-serif text-2xl font-semibold tracking-wide text-rice">
            China Vista
          </span>
          <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.28em] text-rice/78">
            视界中国
          </span>
        </Link>

        <nav
          className={cn(
            "hidden items-center rounded-full border px-4 py-2 text-sm font-semibold text-rice/95 shadow-[0_14px_40px_rgba(0,0,0,0.22)] backdrop-blur-2xl lg:flex",
            scrolled ? "border-rice/14 bg-ink/62" : "border-rice/18 bg-ink/48"
          )}
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-2 text-rice/95 transition hover:bg-rice/12 hover:text-white",
                item.href === "/planner" && "text-gold"
              )}
            >
              {item.label}
            </Link>
          ))}
          {isAdmin ? (
            <Link
              href="/admin"
              className="rounded-full px-4 py-2 text-rice/95 transition hover:bg-rice/12 hover:text-white"
            >
              管理
            </Link>
          ) : null}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/cities"
            aria-label="搜索旅行内容"
            className="focus-ring hidden h-11 w-11 items-center justify-center rounded-full border border-rice/18 bg-ink/48 text-rice shadow-[0_14px_40px_rgba(0,0,0,0.18)] backdrop-blur-2xl transition hover:bg-ink/62 md:flex"
          >
            <Search className="h-5 w-5" />
          </Link>
          <Link
            href={userHref}
            className="focus-ring hidden items-center gap-2 rounded-full border border-rice/50 bg-rice px-4 py-2 text-sm font-semibold text-ink shadow-[0_14px_40px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5 hover:bg-white md:inline-flex"
          >
            <UserRound className="h-4 w-4" />
            {userLabel}
          </Link>
          <button
            onClick={() => setOpen((value) => !value)}
            className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-rice/18 bg-ink/48 text-rice backdrop-blur-2xl lg:hidden"
            aria-label="打开导航"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-ink/92 px-4 pb-6 pt-3 text-rice backdrop-blur-2xl lg:hidden">
          <div className="container-shell grid gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-rice/95 transition hover:bg-white/8 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            {isAdmin ? (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-rice/95 transition hover:bg-white/8 hover:text-white"
              >
                管理后台
              </Link>
            ) : null}
            <Link
              href={userHref}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-rice px-4 py-3 text-sm font-semibold text-ink"
            >
              {userLabel}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
