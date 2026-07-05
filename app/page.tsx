import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AiPlanningPanel } from "@/components/ai-planning-panel";
import { ContentCard } from "@/components/content/content-card";
import { ContentEmpty } from "@/components/content/content-empty";
import { HomeMusicCarousel } from "@/components/home-music-carousel";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/section-title";
import { VideoHero } from "@/components/video-hero";
import { getContentConfig, type ContentType } from "@/lib/content/config";
import { getContentList, getFavoriteKeySet } from "@/lib/content/queries";

const homeSections: Array<{
  type: ContentType;
  eyebrow: string;
  title: string;
  description: string;
  dark?: boolean;
}> = [
  {
    type: "featured",
    eyebrow: "Featured Journeys",
    title: "编辑精选：从影像灵感进入真实路线",
    description: "精选专题从 Supabase 读取，适合直接收藏、查看详情，或加入 AI 规划继续生成多日路线。"
  },
  {
    type: "city",
    eyebrow: "Cities",
    title: "中国城市旅行专题",
    description: "北京、上海、杭州、成都、重庆等城市内容全部来自数据库，可进入详情并加入规划。"
  },
  {
    type: "scenery",
    eyebrow: "Nature",
    title: "山川湖海与四季风景",
    description: "自然风景不只是背景，而是决定旅行节奏的第一帧。"
  },
  {
    type: "food",
    eyebrow: "Food & Streets",
    title: "美食与城市烟火气",
    description: "把小吃街、茶馆、市集和地方餐馆变成可以被 AI 使用的真实规划素材。",
    dark: true
  },
  {
    type: "culture",
    eyebrow: "Human Stories",
    title: "人文街区、博物馆与慢生活",
    description: "从城市肌理里读出旅行的温度，适合 City Walk、亲子和深度文化路线。"
  },
  {
    type: "entertainment",
    eyebrow: "After Dark",
    title: "夜游、展览与城市娱乐",
    description: "夜景、演出、展览与周末娱乐项目可以直接加入 AI 规划待办清单。"
  }
];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [favoriteKeys, ...sectionResults] = await Promise.all([
    getFavoriteKeySet(),
    ...homeSections.map((section) => getContentList(section.type))
  ]);

  return (
    <main>
      <VideoHero />
      <HomeMusicCarousel />

      {homeSections.map((section, index) => {
        const result = sectionResults[index];
        const config = getContentConfig(section.type);
        const items = result.items.slice(0, section.type === "featured" ? 3 : 6);

        return (
          <section
            key={section.type}
            className={section.dark ? "section-y bg-ink text-rice" : "section-y bg-rice"}
          >
            <div className="container-shell">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
                <Reveal>
                  <SectionTitle
                    eyebrow={section.eyebrow}
                    title={section.title}
                    description={section.description}
                    className={
                      section.dark
                        ? "text-rice [&_h2]:text-rice [&_p]:text-rice/66"
                        : undefined
                    }
                  />
                </Reveal>
                <Link
                  href={config.basePath}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:-translate-y-0.5"
                >
                  查看全部
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {items.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {items.map((item, itemIndex) => (
                    <Reveal key={item.id} delay={itemIndex * 0.05}>
                      <ContentCard
                        item={item}
                        config={config}
                        favorited={favoriteKeys.has(`${config.type}:${item.id}`)}
                      />
                    </Reveal>
                  ))}
                </div>
              ) : (
                <ContentEmpty
                  config={config}
                  configured={result.configured}
                  error={result.error}
                />
              )}
            </div>
          </section>
        );
      })}

      <AiPlanningPanel />
    </main>
  );
}
