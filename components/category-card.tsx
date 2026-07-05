import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { FilmCategory } from "@/lib/data";

const categoryHref: Record<string, string> = {
  nature: "/scenery",
  city: "/cities",
  night: "/scenery?category=夜景",
  rail: "/featured?tag=高铁",
  human: "/culture",
  road: "/featured?tag=公路"
};

export function CategoryCard({ category }: { category: FilmCategory }) {
  return (
    <Link
      href={categoryHref[category.slug] || "/featured"}
      className="group relative block min-h-[260px] overflow-hidden rounded-lg bg-ink text-rice shadow-soft"
    >
      <Image
        src={category.image}
        alt={`${category.title}专题`}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/88 via-ink/28 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <div className="flex items-end justify-between gap-5">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-rice/54">
              {category.count} videos
            </p>
            <h3 className="mt-3 font-serif text-3xl font-semibold">{category.title}</h3>
            <p className="mt-3 max-w-sm text-sm leading-7 text-rice/68">{category.description}</p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/24 bg-white/10 transition group-hover:-translate-y-1 group-hover:bg-rice group-hover:text-ink">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
