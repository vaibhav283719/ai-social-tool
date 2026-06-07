import { PLAN_LIMITS, type PlanName } from "@/lib/credits";

export type UsageRecord = {
  tool: string;
  createdAt: string;
  creditsSpent: number;
  prompt: string;
};

type DemoUserState = {
  email: string;
  plan: PlanName;
  credits: number;
  referrals: number;
  usage: UsageRecord[];
};

const demoUser: DemoUserState = {
  email: "demo@aisocialtool.dev",
  plan: "free",
  credits: PLAN_LIMITS.free.monthlyCredits,
  referrals: 0,
  usage: [],
};

export function getDemoUser() {
  return demoUser;
}

export function consumeCredits(amount: number): boolean {
  if (demoUser.credits < amount) return false;
  demoUser.credits -= amount;
  return true;
}

export function addUsage(entry: UsageRecord) {
  demoUser.usage.unshift(entry);
  demoUser.usage = demoUser.usage.slice(0, 100);
}
