import Image from "next/image";
import type { CityVideoCollection } from "@/lib/data";

export function CityVideoCard({ city }: { city: CityVideoCollection }) {
  return (
    <article className="group overflow-hidden rounded-lg bg-ink text-rice shadow-soft">
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={city.image}
          alt={`${city.city}旅行影像`}
          fill
          sizes="(max-width: 768px) 80vw, 24vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/88 via-ink/22 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-rice/58">{city.count} videos</p>
          <h3 className="mt-2 font-serif text-3xl font-semibold">{city.city}</h3>
          <p className="mt-3 text-sm leading-7 text-rice/70">{city.mood}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {city.keywords.map((keyword) => (
              <span key={keyword} className="rounded-full bg-white/12 px-3 py-1 text-xs text-rice/72">
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
