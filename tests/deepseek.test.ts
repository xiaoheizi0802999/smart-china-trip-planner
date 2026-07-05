import { describe, expect, it } from "vitest";
import { resolveDeepSeekChatCompletionsUrl } from "@/lib/deepseek";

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
});
