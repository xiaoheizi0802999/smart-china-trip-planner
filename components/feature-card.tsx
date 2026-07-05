import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function FeatureCard({
  icon: Icon,
  title,
  description,
  className
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "soft-border group rounded-lg bg-rice/72 p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lift",
        className
      )}
    >
      <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-bamboo/10 text-bamboo transition group-hover:bg-bamboo group-hover:text-white">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="font-serif text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-soot/68">{description}</p>
    </div>
  );
}
