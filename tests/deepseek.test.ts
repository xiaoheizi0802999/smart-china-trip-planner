import { describe, expect, it } from "vitest";
import {
  resolveDeepSeekChatCompletionsUrl,
  resolveDeepSeekModel,
  deepseekRequestTimeoutMs
} from "@/lib/deepseek";

describe("DeepSeek API configuration", () => {
  it("normalizes base URLs to the chat completions endpoint", () => {
    expect(resolveDeepSeekChatCompletionsUrl("https://api.deepseek.com")).toBe(
      "https://api.deepseek.com/chat/completions"
    );
    expect(resolveDeepSeekChatCompletionsUrl("https://api.deepseek.com/")).toBe(
      "https://api.deepseek.com/chat/completions"
    );
    expect(resolveDeepSeekChatCompletionsUrl("https://api.deepseek.com/v1")).toBe(
      "https://api.deepseek.com/v1/chat/completions"
    );
    expect(
      resolveDeepSeekChatCompletionsUrl("https://api.deepseek.com/chat/completions")
    ).toBe("https://api.deepseek.com/chat/completions");
  });

  it("uses the fast non-deprecated official model for direct DeepSeek requests", () => {
    expect(resolveDeepSeekModel("https://api.deepseek.com", "deepseek-v4-pro")).toBe(
      "deepseek-v4-flash"
    );
    expect(
      resolveDeepSeekModel("https://api.deepseek.com/chat/completions", "deepseek-chat")
    ).toBe("deepseek-v4-flash");
    expect(
      resolveDeepSeekModel("https://api.deepseek.com/chat/completions", "deepseek-v4-flash")
    ).toBe("deepseek-v4-flash");
    expect(resolveDeepSeekModel("https://openrouter.ai/api/v1", "deepseek/deepseek-chat")).toBe(
      "deepseek/deepseek-chat"
    );
  });

  it("allows enough time for complete itinerary JSON generation", () => {
    expect(deepseekRequestTimeoutMs).toBeGreaterThanOrEqual(90000);
  });
});
