export type PlanName = "free" | "starter" | "growth" | "scale";

export const PLAN_LIMITS: Record<PlanName, { monthlyCredits: number; monthlyPriceUsd: number }> = {
  free: { monthlyCredits: 10, monthlyPriceUsd: 0 },
  starter: { monthlyCredits: 100, monthlyPriceUsd: 9.99 },
  growth: { monthlyCredits: 500, monthlyPriceUsd: 24.99 },
  scale: { monthlyCredits: 1000, monthlyPriceUsd: 49.99 },
};

export const CREDIT_BUNDLES = [
  { id: "bundle-50", credits: 50, usd: 5 },
  { id: "bundle-500", credits: 500, usd: 20 },
  { id: "bundle-1500", credits: 1500, usd: 49 },
];
