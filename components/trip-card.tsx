import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Heart, MapPin } from "lucide-react";
import { cityImages } from "@/lib/data";
import type { PlannerResultRow } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function TripCard({
  trip,
  actions
}: {
  trip: PlannerResultRow;
  actions?: React.ReactNode;
}) {
  const cities = Array.from(new Set(trip.ai_result.dailyRoutes.map((day) => day.city)));
  const firstCity = cities[0] || "上海";
  const cover = cityImages[firstCity] || cityImages["上海"];

  return (
    <article className="group overflow-hidden rounded-lg bg-rice shadow-soft">
      <Link href={`/trips/${trip.id}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={cover}
            alt={`${trip.title}封面`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
          {trip.is_favorited ? (
            <span className="absolute right-4 top-4 rounded-full bg-rice/90 p-2 text-wine">
              <Heart className="h-4 w-4 fill-current" />
            </span>
          ) : null}
          <div className="absolute bottom-4 left-4 right-4 text-rice">
            <p className="text-xs uppercase tracking-[0.18em] text-rice/72">{formatDate(trip.created_at)}</p>
            <h3 className="mt-2 line-clamp-2 font-serif text-2xl font-semibold">{trip.title}</h3>
          </div>
        </div>
      </Link>
      <div className="p-5">
        <div className="flex flex-wrap gap-3 text-sm text-soot/68">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {cities.join(" / ")}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-4 w-4" />
            {trip.ai_result.dailyRoutes.length} 天
          </span>
        </div>
        <p className="mt-4 line-clamp-3 text-sm leading-7 text-soot/68">{trip.summary || trip.ai_result.overview}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {trip.ai_result.suitableFor.slice(0, 4).map((tag) => (
            <span key={tag} className="rounded-full bg-porcelain px-3 py-1 text-xs text-soot/62">
              {tag}
            </span>
          ))}
        </div>
        {actions ? <div className="mt-5">{actions}</div> : null}
      </div>
    </article>
  );
}
