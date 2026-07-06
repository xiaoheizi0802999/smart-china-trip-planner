import type { BudgetLevel, TravelPace, TravelPreference } from "@/lib/types";

export const cityOptions = [
  "北京",
  "上海",
  "广州",
  "深圳",
  "杭州",
  "成都",
  "南京",
  "西安",
  "重庆",
  "苏州",
  "厦门",
  "长沙"
];

export const preferenceOptions: TravelPreference[] = [
  "美食",
  "景点",
  "打卡拍照",
  "游乐项目",
  "博物馆",
  "夜景",
  "City Walk",
  "购物",
  "亲子",
  "自然风光",
  "历史文化"
];

export const paceOptions: TravelPace[] = ["轻松", "适中", "紧凑"];

export const budgetOptions: BudgetLevel[] = ["经济", "中等", "高品质"];

export const cityImages: Record<string, string> = {
  北京: "https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?auto=format&fit=crop&w=1200&q=80",
  上海: "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1200&q=80",
  广州: "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1200&q=80",
  深圳: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
  杭州: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  成都: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=1200&q=80",
  南京: "https://images.unsplash.com/photo-1565623833408-d77e39b88af6?auto=format&fit=crop&w=1200&q=80",
  西安: "https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?auto=format&fit=crop&w=1200&q=80",
  重庆: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=80",
  苏州: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=80",
  厦门: "https://images.unsplash.com/photo-1565881606991-789a8dff9dbb?auto=format&fit=crop&w=1200&q=80",
  长沙: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=1200&q=80"
};

export const heroVideo =
  "https://videos.pexels.com/video-files/2169880/2169880-uhd_2560_1440_30fps.mp4";

export const heroPoster =
  "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1800&q=85";

export const homeCases = [
  {
    name: "江南慢行 5 日",
    text: "杭州、苏州、上海之间留足水乡和街巷时间，节奏像翻开一本城市散文。",
    city: "杭州 / 苏州 / 上海"
  },
  {
    name: "亲子博物馆 4 日",
    text: "北京核心馆藏、轻松午休、晚间胡同散步，孩子和大人都不用被行程追着走。",
    city: "北京"
  },
  {
    name: "烟火夜游 3 日",
    text: "成都茶馆、巷子小吃和夜景路线串联，预算清楚，路线也少绕路。",
    city: "成都"
  }
];

export type FilmNavItem = {
  href: string;
  label: string;
};

export type FilmCategory = {
  title: string;
  slug: string;
  description: string;
  count: number;
  image: string;
};

export type FeaturedVideo = {
  title: string;
  description: string;
  location: string;
  duration: string;
  category: string;
  image: string;
};

export type HeroFilmSlide = {
  title: string;
  subtitle: string;
  location: string;
  duration: string;
  video: string;
  poster: string;
  maxDurationSeconds?: number;
};

export type CityVideoCollection = {
  city: string;
  keywords: string[];
  mood: string;
  count: number;
  image: string;
};

export const filmNavigation: FilmNavItem[] = [
  { href: "/", label: "首页" },
  { href: "/cities", label: "城市" },
  { href: "/scenery", label: "风景" },
  { href: "/food", label: "美食" },
  { href: "/culture", label: "人文" },
  { href: "/entertainment", label: "娱乐" },
  { href: "/featured", label: "精选" },
  { href: "/planner", label: "AI规划" }
];

export const heroFilmSlides: HeroFilmSlide[] = [
  {
    title: "晨曦中国：山河与城的交响",
    subtitle:
      "自然山河、城市气息、街巷烟火、高铁飞驰，用镜头记录中国的真实与感动。",
    location: "桂林 / 江南 / 高铁窗外",
    duration: "08:24",
    maxDurationSeconds: 15,
    video:
      "https://videos.pexels.com/video-files/2169880/2169880-uhd_2560_1440_30fps.mp4",
    poster:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85"
  },
  {
    title: "雨夜街巷：城市灯火慢慢亮起",
    subtitle:
      "雨后的路面、街边小店、人群与灯光，一起构成城市夜晚最柔软的部分。",
    location: "上海 / 重庆 / 成都",
    duration: "06:48",
    video:
      "https://videos.pexels.com/video-files/1851190/1851190-hd_1920_1080_25fps.mp4",
    poster:
      "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1800&q=85"
  },
  {
    title: "车窗之外：从站台到山谷",
    subtitle:
      "高铁进站、地铁换乘、窗外远山和公路风景，旅途在移动中展开。",
    location: "高铁 / 地铁 / 公路旅行",
    duration: "07:12",
    video:
      "https://videos.pexels.com/video-files/5838634/5838634-hd_1920_1080_30fps.mp4",
    poster:
      "https://images.unsplash.com/photo-1535535112387-56ffe8db21ff?auto=format&fit=crop&w=1800&q=85"
  }
];

export const filmCategories: FilmCategory[] = [
  {
    title: "自然风景",
    slug: "nature",
    description: "山川、湖泊、森林、云海与四季风光。",
    count: 128,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "中国城市",
    slug: "city",
    description: "街景、地标、城市步行与真实生活瞬间。",
    count: 96,
    image:
      "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "中国夜景",
    slug: "night",
    description: "雨夜反光、街巷灯火、江岸与山城夜色。",
    count: 74,
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "高铁地铁",
    slug: "rail",
    description: "车窗风景、进站、换乘和旅途移动视角。",
    count: 52,
    image:
      "https://images.unsplash.com/photo-1535535112387-56ffe8db21ff?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "美食人文",
    slug: "human",
    description: "市集、小吃街、茶馆、餐馆与清晨早餐摊。",
    count: 83,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "公路旅行",
    slug: "road",
    description: "公路、海岸、山谷和旅途中的停留。",
    count: 41,
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=85"
  }
];

export const featuredVideos: FeaturedVideo[] = [
  {
    title: "雨夜上海街头",
    description: "路面反光、梧桐树影和深夜小店，城市在雨声里慢下来。",
    location: "上海",
    duration: "05:42",
    category: "城市夜景",
    image:
      "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "北京胡同晨光",
    description: "清晨的早点摊、窄巷脚步声和老城墙下的第一束光。",
    location: "北京",
    duration: "04:36",
    category: "人文街景",
    image:
      "https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "成都夜市与烟火气",
    description: "火锅热气、小吃摊灯泡和茶馆门口的慢生活。",
    location: "成都",
    duration: "06:18",
    category: "美食人文",
    image:
      "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "广州地铁与城市脉搏",
    description: "站台、换乘、人流与珠江新城的傍晚灯光。",
    location: "广州",
    duration: "03:59",
    category: "高铁地铁",
    image:
      "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "高铁穿越山水之间",
    description: "车窗外的河流、远山和村落，把旅途变成连续的长镜头。",
    location: "西南山地",
    duration: "08:24",
    category: "旅途交通",
    image:
      "https://images.unsplash.com/photo-1535535112387-56ffe8db21ff?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "杭州湖畔晨雾",
    description: "薄雾、湖面、小船和清晨散步的人，像一段安静的片头。",
    location: "杭州",
    duration: "05:08",
    category: "自然风景",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "重庆山城夜景",
    description: "坡道、江面、轨道交通和错落灯火，夜色有真实的重量。",
    location: "重庆",
    duration: "07:31",
    category: "中国夜景",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "苏州园林与慢生活",
    description: "水面、窗棂、茶盏与步行节奏，江南的安静被细节托住。",
    location: "苏州",
    duration: "06:02",
    category: "城市人文",
    image:
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=85"
  }
];

export const cityVideoCollections: CityVideoCollection[] = [
  {
    city: "北京",
    keywords: ["胡同", "晨光", "博物馆"],
    mood: "老城肌理与清晨烟火",
    count: 28,
    image: cityImages["北京"]
  },
  {
    city: "上海",
    keywords: ["雨夜", "街区", "江岸"],
    mood: "湿润灯光与都市漫游",
    count: 34,
    image: cityImages["上海"]
  },
  {
    city: "广州",
    keywords: ["地铁", "骑楼", "早茶"],
    mood: "热烈、潮湿、有生活密度",
    count: 22,
    image: cityImages["广州"]
  },
  {
    city: "深圳",
    keywords: ["海岸", "通勤", "夜色"],
    mood: "年轻城市与海风",
    count: 20,
    image: cityImages["深圳"]
  },
  {
    city: "杭州",
    keywords: ["湖畔", "茶山", "晨雾"],
    mood: "山水之间的慢节奏",
    count: 26,
    image: cityImages["杭州"]
  },
  {
    city: "成都",
    keywords: ["夜市", "茶馆", "小吃"],
    mood: "松弛烟火与街头食欲",
    count: 31,
    image: cityImages["成都"]
  },
  {
    city: "重庆",
    keywords: ["山城", "轻轨", "夜景"],
    mood: "立体城市与江岸灯火",
    count: 29,
    image: cityImages["重庆"]
  },
  {
    city: "苏州",
    keywords: ["园林", "水巷", "慢生活"],
    mood: "江南窗影与水面反光",
    count: 18,
    image: cityImages["苏州"]
  }
];

export const natureCollections: FilmCategory[] = [
  filmCategories[0],
  {
    title: "湖泊晨雾",
    slug: "lake",
    description: "清晨水面、薄雾、小船和山影。",
    count: 37,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "海岸线",
    slug: "coast",
    description: "海风、公路、浪声和日落。",
    count: 44,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "森林与雪景",
    slug: "forest-snow",
    description: "森林深处、雪落枝头与冬日路途。",
    count: 33,
    image:
      "https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?auto=format&fit=crop&w=1200&q=85"
  }
];

export const humanStories = [
  {
    title: "清晨早餐摊",
    text: "蒸汽、油锅声和第一批赶路的人，是城市醒来的方式。",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "茶馆与咖啡馆",
    text: "旅行不只在景点，也在一张桌子、一杯茶和一段停留里。",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "市集与夜市",
    text: "摊位灯光、人群声音和地方味道，把城市变得可以靠近。",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=85"
  }
];

export const aiPlanningFeature = {
  href: "/planner",
  title: "AI 旅行规划仍在这里",
  description:
    "看完影像灵感后，把想去的城市、天数、偏好和预算交给 AI，生成一份可以出发的中国旅行路线。",
  action: "生成我的路线"
};

export const pageHeroImages = {
  discover:
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85",
  city:
    "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1800&q=85",
  night:
    "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1800&q=85",
  rail:
    "https://images.unsplash.com/photo-1535535112387-56ffe8db21ff?auto=format&fit=crop&w=1800&q=85",
  human:
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=85",
  planner:
    "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1800&q=85",
  dashboard:
    "https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?auto=format&fit=crop&w=1800&q=85"
};
