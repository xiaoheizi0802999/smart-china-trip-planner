import { z } from "zod";
import { deepseekApiKey, deepseekApiUrl, deepseekModel } from "@/lib/env";
import type { AiTravelPlan, PlannerPayload } from "@/lib/types";

const dayPlanSchema = z.object({
  day: z.number(),
  city: z.string(),
  theme: z.string(),
  morning: z.string(),
  afternoon: z.string(),
  evening: z.string(),
  recommendedSpots: z.array(z.string()),
  foodRecommendations: z.array(z.string()),
  photoTips: z.array(z.string()),
  entertainmentTips: z.array(z.string()),
  transportAdvice: z.string(),
  budgetTip: z.string()
});

const aiTravelPlanSchema = z.object({
  title: z.string(),
  overview: z.string(),
  cityArrangement: z.array(z.string()),
  dailyRoutes: z.array(dayPlanSchema),
  recommendedSpots: z.array(z.string()),
  foodRecommendations: z.array(z.string()),
  photoTips: z.array(z.string()),
  entertainmentTips: z.array(z.string()),
  transportAdvice: z.string(),
  notes: z.array(z.string()),
  suitableFor: z.array(z.string()),
  budgetTips: z.array(z.string())
});

export function resolveDeepSeekChatCompletionsUrl(rawUrl: string) {
  try {
    const url = new URL(rawUrl);
    const pathname = url.pathname.replace(/\/+$/, "");
    if (pathname.endsWith("/chat/completions")) {
      url.pathname = pathname;
      return url.toString();
    }

    url.pathname = `${pathname}/chat/completions`.replace(/^\/?/, "/").replace(/\/{2,}/g, "/");
    return url.toString();
  } catch {
    const trimmed = rawUrl.replace(/\/+$/, "");
    return trimmed.endsWith("/chat/completions") ? trimmed : `${trimmed}/chat/completions`;
  }
}

export const deepseekRequestTimeoutMs = 90000;

function isOfficialDeepSeekUrl(rawUrl: string) {
  try {
    const hostname = new URL(rawUrl).hostname;
    return hostname === "api.deepseek.com" || hostname.endsWith(".deepseek.com");
  } catch {
    return false;
  }
}

export function resolveDeepSeekModel(rawUrl: string, configuredModel: string) {
  const model = configuredModel.trim() || "deepseek-v4-flash";

  if (!isOfficialDeepSeekUrl(rawUrl)) {
    return model;
  }

  if (
    model === "deepseek-chat" ||
    model === "deepseek-reasoner" ||
    model === "deepseek-v4-pro"
  ) {
    return "deepseek-v4-flash";
  }

  return model;
}

export function buildTravelPrompt(payload: PlannerPayload, plannerItems: string[] = []) {
  return `
你是一名专业中国旅行规划师，熟悉中国城市交通、景点、美食、拍照玩法、亲子玩法、城市文化、地铁和高铁衔接。

请根据用户输入生成合理、实用、有旅行体验的中国城市路线。不要堆砌景点，不要安排过度紧张。根据出行节奏控制强度，根据预算给出建议，根据偏好突出美食、拍照、游乐项目等内容。

用户输入：
- 总天数：${payload.totalDays}
- 城市：${payload.cities.join("、")}
- 城市天数分配：${JSON.stringify(payload.cityDayAllocation)}
- 偏好：${payload.preferences.join("、")}
- 节奏：${payload.pace}
- 预算：${payload.budget}
- 已加入 AI 规划的内容：${plannerItems.length > 0 ? plannerItems.join("、") : "无"}
- 补充需求：${payload.extraRequirements || "无"}

请只返回 JSON，不要 Markdown，不要代码块。JSON 结构必须符合：
{
  "title": "行程标题",
  "overview": "总体概述",
  "cityArrangement": ["城市安排"],
  "dailyRoutes": [
    {
      "day": 1,
      "city": "城市",
      "theme": "当日主题",
      "morning": "上午安排",
      "afternoon": "下午安排",
      "evening": "晚上安排",
      "recommendedSpots": ["景点"],
      "foodRecommendations": ["美食"],
      "photoTips": ["打卡拍照建议"],
      "entertainmentTips": ["游乐项目建议"],
      "transportAdvice": "推荐交通",
      "budgetTip": "预计预算"
    }
  ],
  "recommendedSpots": ["总体推荐景点"],
  "foodRecommendations": ["总体美食推荐"],
  "photoTips": ["总体拍照建议"],
  "entertainmentTips": ["总体游乐项目建议"],
  "transportAdvice": "总体交通建议",
  "notes": ["注意事项"],
  "suitableFor": ["适合人群"],
  "budgetTips": ["预算提示"]
}
`.trim();
}

function extractJson(text: string) {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  return fenced?.[1]?.trim() ?? trimmed;
}

export async function generateTravelPlan(
  payload: PlannerPayload,
  plannerItems: string[] = []
): Promise<AiTravelPlan> {
  if (!deepseekApiKey) {
    throw new Error("DEEPSEEK_API_KEY 未配置，无法生成真实 AI 行程。");
  }

  const requestUrl = resolveDeepSeekChatCompletionsUrl(deepseekApiUrl);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), deepseekRequestTimeoutMs);

  try {
    const response = await fetch(requestUrl, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${deepseekApiKey}`
      },
      body: JSON.stringify({
        model: resolveDeepSeekModel(requestUrl, deepseekModel),
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: "你是一名克制、专业、熟悉中国城市旅行的旅行规划师。"
          },
          {
            role: "user",
            content: buildTravelPrompt(payload, plannerItems)
          }
        ],
        temperature: 0.55
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`DeepSeek API 请求失败（${response.status}）：${errorText}`);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;

    if (!content || typeof content !== "string") {
      throw new Error("DeepSeek 未返回可解析的行程内容。");
    }

    const parsedJson = JSON.parse(extractJson(content));
    return aiTravelPlanSchema.parse(parsedJson);
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("DeepSeek 请求超时（已等待 90 秒），请减少城市/天数后重试或稍后再试。");
    }
    if (error instanceof SyntaxError || error instanceof z.ZodError) {
      throw new Error("DeepSeek 返回格式不符合结构化行程要求，请重试。");
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
