import { MetroSelector } from "@/components/metro-selector";
import { PageHero } from "@/components/page-hero";
import { pageHeroImages } from "@/lib/data";

export default function MetroPage() {
  return (
    <main className="min-h-screen bg-rice">
      <PageHero
        eyebrow="Metro Guide"
        title="地铁路线辅助"
        description="像城市交通指南一样查看北京、上海、广州、深圳、杭州和成都的示例线路。"
        image={pageHeroImages.rail}
      />
      <section className="container-shell py-20">
        <MetroSelector />
      </section>
    </main>
  );
}
