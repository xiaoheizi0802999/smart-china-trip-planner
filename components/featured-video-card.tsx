import Image from "next/image";
import { Play } from "lucide-react";
import type { FeaturedVideo } from "@/lib/data";

export function FeaturedVideoCard({
  video,
  large = false
}: {
  video: FeaturedVideo;
  large?: boolean;
}) {
  return (
    <article className="group overflow-hidden rounded-lg bg-rice shadow-soft">
      <div className={large ? "relative aspect-[16/9] overflow-hidden" : "relative aspect-[4/3] overflow-hidden"}>
        <Image
          src={video.image}
          alt={video.title}
          fill
          sizes={large ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 25vw"}
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/78 via-ink/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-ink/58 px-3 py-1 text-xs text-rice backdrop-blur">
          {video.duration}
        </span>
        <span className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/14 text-rice backdrop-blur transition group-hover:scale-105 group-hover:bg-rice group-hover:text-ink">
          <Play className="h-5 w-5 fill-current" />
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-wine">
          <span>{video.location}</span>
          <span>{video.category}</span>
        </div>
        <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">{video.title}</h3>
        <p className="mt-3 text-sm leading-7 text-soot/68">{video.description}</p>
      </div>
    </article>
  );
}
