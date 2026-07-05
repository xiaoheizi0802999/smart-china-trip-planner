export type QuotaInput = {
  vipStatus: boolean;
  dailyQuota?: number | null;
  usedQuota?: number | null;
  lastQuotaResetAt?: string | null;
  now?: Date;
};

export type QuotaState = {
  dailyQuota: number;
  usedQuota: number;
  remainingQuota: number;
  shouldPersistReset: boolean;
  resetAt: Date;
};

export function getDailyQuotaLimit(vipStatus: boolean) {
  return vipStatus ? 20 : 3;
}

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function calculateQuotaState(input: QuotaInput): QuotaState {
  const now = input.now ?? new Date();
  const limit = getDailyQuotaLimit(input.vipStatus);
  const lastReset = input.lastQuotaResetAt ? new Date(input.lastQuotaResetAt) : null;
  const shouldReset = !lastReset || dateKey(lastReset) !== dateKey(now);
  const usedQuota = shouldReset ? 0 : Math.max(0, input.usedQuota ?? 0);
  const dailyQuota = shouldReset ? limit : input.dailyQuota ?? limit;

  return {
    dailyQuota,
    usedQuota,
    remainingQuota: Math.max(0, dailyQuota - usedQuota),
    shouldPersistReset: shouldReset,
    resetAt: now
  };
}

export function canConsumeQuota(state: QuotaState, cost = 1) {
  return state.remainingQuota >= cost;
}

export function consumeQuota(state: QuotaState, cost = 1): QuotaState {
  const usedQuota = state.usedQuota + cost;

  return {
    ...state,
    usedQuota,
    remainingQuota: Math.max(0, state.dailyQuota - usedQuota)
  };
}
