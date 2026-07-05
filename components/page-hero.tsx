import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  children,
  compact = false,
  className
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  children?: ReactNode;
  compact?: boolean;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-ink text-rice",
        compact ? "pt-28 pb-14" : "pt-32 pb-20",
        className
      )}
    >
      <Image
        src={image}
        alt={title}
        fill
        priority={compact}
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/88 via-ink/58 to-ink/22" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/42 via-transparent to-ink/78" />
      <div className="absolute inset-0 -z-10 shadow-[inset_0_0_150px_rgba(0,0,0,0.52)]" />
      <div className="container-shell">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
        <h1 className="mt-5 max-w-5xl font-serif text-4xl font-semibold leading-tight md:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-8 text-rice/72 md:text-lg">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
