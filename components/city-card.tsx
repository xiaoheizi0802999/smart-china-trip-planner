import Image from "next/image";
import { cityImages } from "@/lib/data";

export function CityCard({ city, label }: { city: string; label: string }) {
  return (
    <div className="group overflow-hidden rounded-lg bg-ink text-rice shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={cityImages[city] || cityImages["上海"]}
          alt={`${city}旅行灵感`}
          fill
          sizes="(max-width: 768px) 90vw, 25vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/82 via-ink/12 to-transparent" />
        <div className="absolute bottom-0 p-5">
          <p className="font-serif text-2xl font-semibold">{city}</p>
          <p className="mt-2 text-sm leading-6 text-rice/72">{label}</p>
        </div>
      </div>
    </div>
  );
}
