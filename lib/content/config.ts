export type ContentType =
  | "city"
  | "scenery"
  | "food"
  | "culture"
  | "entertainment"
  | "featured";

export type ContentTable =
  | "cities"
  | "scenery"
  | "foods"
  | "cultures"
  | "entertainments"
  | "featured_topics";

export type ContentFilters = {
  query?: string;
  city?: string;
  category?: string;
  budget?: string;
  days?: number;
  audience?: string;
  season?: string;
  tag?: string;
};

export type ContentTypeConfig = {
  type: ContentType;
  table: ContentTable;
  label: string;
  navLabel: string;
  basePath: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  emptyTitle: string;
  addToPlannerLabel: string;
};

export type PrimaryNavigationItem = {
  href: string;
  label: string;
};

export type PlannerItemLike = {
  id: string;
  title: string;
  priority?: number | null;
};

export const contentTypeConfigs: ContentTypeConfig[] = [
  {
    type: "city",
    table: "cities",
    label: "城市",
    navLabel: "城市",
    basePath: "/cities",
    heroEyebrow: "City Guide",
    heroTitle: "中国城市旅行指南",
    heroDescription: "从城市气质、推荐天数、热门玩法、预算与季节里，找到适合你的下一站。",
    emptyTitle: "没有找到匹配的城市",
    addToPlannerLabel: "加入 AI 规划"
  },
  {
    type: "scenery",
    table: "scenery",
    label: "风景",
    navLabel: "风景",
    basePath: "/scenery",
    heroEyebrow: "Scenery",
    heroTitle: "自然风景与拍照路线",
    heroDescription: "山川、湖海、古镇、雪景、夜景与摄影打卡地，按季节和玩法筛选。",
    emptyTitle: "没有找到匹配的风景内容",
    addToPlannerLabel: "加入 AI 规划"
  },
  {
    type: "food",
    table: "foods",
    label: "美食",
    navLabel: "美食",
    basePath: "/food",
    heroEyebrow: "Food Trails",
    heroTitle: "中国城市美食路线",
    heroDescription: "夜市、小吃、早茶、火锅与地方菜，把烟火气放进真实旅行路线。",
    emptyTitle: "没有找到匹配的美食内容",
    addToPlannerLabel: "加入 AI 规划"
  },
  {
    type: "culture",
    table: "cultures",
    label: "人文",
    navLabel: "人文",
    basePath: "/culture",
    heroEyebrow: "Culture",
    heroTitle: "城市人文与历史街区",
    heroDescription: "博物馆、非遗、古镇、书店、老建筑与城市故事，适合慢慢走。",
    emptyTitle: "没有找到匹配的人文内容",
    addToPlannerLabel: "加入 AI 规划"
  },
  {
    type: "entertainment",
    table: "entertainments",
    label: "娱乐",
    navLabel: "娱乐",
    basePath: "/entertainment",
    heroEyebrow: "Entertainment",
    heroTitle: "城市娱乐与夜游玩法",
    heroDescription: "展览、演出、Livehouse、市集、主题乐园和年轻人喜欢的城市玩法。",
    emptyTitle: "没有找到匹配的娱乐内容",
    addToPlannerLabel: "加入 AI 规划"
  },
  {
    type: "featured",
    table: "featured_topics",
    label: "精选",
    navLabel: "精选",
    basePath: "/featured",
    heroEyebrow: "Featured",
    heroTitle: "编辑精选旅行专题",
    heroDescription: "按主题、城市、天数、预算与适合人群聚合精选路线。",
    emptyTitle: "没有找到匹配的精选专题",
    addToPlannerLabel: "加入 AI 规划"
  }
];

export function getContentConfig(type: ContentType) {
  const config = contentTypeConfigs.find((item) => item.type === type);
  if (!config) {
    throw new Error(`Unsupported content type: ${type}`);
  }
  return config;
}

export function getPrimaryNavigation(): PrimaryNavigationItem[] {
  return [
    { href: "/", label: "首页" },
    ...contentTypeConfigs.map((item) => ({ href: item.basePath, label: item.navLabel })),
    { href: "/planner", label: "AI规划" }
  ];
}

function firstParam(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0];
  return value;
}

function clean(value: string | string[] | undefined) {
  const next = firstParam(value)?.trim();
  return next ? next : undefined;
}

export function createContentFilters(params: Record<string, string | string[] | undefined>): ContentFilters {
  const rawDays = clean(params.days);
  const days = rawDays ? Number(rawDays) : undefined;

  return {
    query: clean(params.q),
    city: clean(params.city),
    category: clean(params.category),
    budget: clean(params.budget),
    days: Number.isFinite(days) ? days : undefined,
    audience: clean(params.audience),
    season: clean(params.season),
    tag: clean(params.tag)
  };
}

export function normalizePlannerItems<T extends PlannerItemLike>(items: T[]) {
  return [...items].sort((left, right) => {
    const leftPriority = left.priority ?? Number.MAX_SAFE_INTEGER;
    const rightPriority = right.priority ?? Number.MAX_SAFE_INTEGER;
    if (leftPriority !== rightPriority) return leftPriority - rightPriority;
    return left.title.localeCompare(right.title, "zh-CN");
  });
}
