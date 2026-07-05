export type UserRole = "user" | "admin";

export type TravelPreference =
  | "美食"
  | "景点"
  | "打卡拍照"
  | "游乐项目"
  | "博物馆"
  | "夜景"
  | "City Walk"
  | "购物"
  | "亲子"
  | "自然风光"
  | "历史文化";

export type TravelPace = "轻松" | "适中" | "紧凑";

export type BudgetLevel = "经济" | "中等" | "高品质";

export type PlannerPayload = {
  totalDays: number;
  cities: string[];
  cityDayAllocation: Record<string, number>;
  preferences: TravelPreference[];
  pace: TravelPace;
  budget: BudgetLevel;
  extraRequirements?: string;
};

export type DayPlan = {
  day: number;
  city: string;
  theme: string;
  morning: string;
  afternoon: string;
  evening: string;
  recommendedSpots: string[];
  foodRecommendations: string[];
  photoTips: string[];
  entertainmentTips: string[];
  transportAdvice: string;
  budgetTip: string;
};

export type AiTravelPlan = {
  title: string;
  overview: string;
  cityArrangement: string[];
  dailyRoutes: DayPlan[];
  recommendedSpots: string[];
  foodRecommendations: string[];
  photoTips: string[];
  entertainmentTips: string[];
  transportAdvice: string;
  notes: string[];
  suitableFor: string[];
  budgetTips: string[];
};

export type UserProfile = {
  id: string;
  user_id: string;
  nickname: string | null;
  avatar_url: string | null;
  role: UserRole;
  vip_status: boolean;
  vip_start_at: string | null;
  vip_end_at: string | null;
  daily_quota: number;
  used_quota: number;
  last_quota_reset_at: string | null;
  created_at: string;
  updated_at: string;
};

export type TravelPlanRow = {
  id: string;
  user_id: string;
  title: string;
  cities: string[];
  total_days: number;
  city_day_allocation: Record<string, number>;
  preferences: string[];
  pace: TravelPace;
  budget: BudgetLevel;
  extra_requirements: string | null;
  ai_result: AiTravelPlan;
  is_favorited: boolean;
  created_at: string;
  updated_at: string;
};

export type PlannerResultRow = {
  id: string;
  user_id: string;
  input_id: string | null;
  title: string;
  summary: string | null;
  ai_result: AiTravelPlan;
  status: "draft" | "saved";
  is_favorited: boolean;
  created_at: string;
  updated_at: string;
};

export type GenerationHistoryRow = {
  id: string;
  user_id: string;
  request_payload: PlannerPayload;
  result_payload: AiTravelPlan;
  quota_cost: number;
  created_at: string;
};

export type VipOrderRow = {
  id: string;
  user_id: string;
  plan_name: string;
  plan_type: string;
  price: number;
  payment_status: string;
  payment_method: string;
  is_mock_payment: boolean;
  created_at: string;
};
