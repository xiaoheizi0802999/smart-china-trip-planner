import { describe, expect, it } from "vitest";
import { calculateQuotaState, getDailyQuotaLimit } from "@/lib/quota";

describe("quota rules", () => {
  it("gives normal users 3 daily planning chances and VIP users 20", () => {
    expect(getDailyQuotaLimit(false)).toBe(3);
    expect(getDailyQuotaLimit(true)).toBe(20);
  });

  it("resets used quota when the last reset happened on a previous local day", () => {
    const state = calculateQuotaState({
      vipStatus: false,
      dailyQuota: 3,
      usedQuota: 3,
      lastQuotaResetAt: "2026-07-04T12:00:00.000Z",
      now: new Date("2026-07-05T01:00:00.000Z")
    });

    expect(state.dailyQuota).toBe(3);
    expect(state.usedQuota).toBe(0);
    expect(state.remainingQuota).toBe(3);
    expect(state.shouldPersistReset).toBe(true);
  });

  it("keeps same-day usage and computes remaining quota", () => {
    const state = calculateQuotaState({
      vipStatus: true,
      dailyQuota: 20,
      usedQuota: 7,
      lastQuotaResetAt: "2026-07-05T00:10:00.000Z",
      now: new Date("2026-07-05T18:30:00.000Z")
    });

    expect(state.dailyQuota).toBe(20);
    expect(state.usedQuota).toBe(7);
    expect(state.remainingQuota).toBe(13);
    expect(state.shouldPersistReset).toBe(false);
  });
});
