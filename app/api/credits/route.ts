import { NextResponse } from "next/server";
import { getDemoUser } from "@/lib/demo-store";

export async function GET() {
  const user = getDemoUser();
  return NextResponse.json({
    success: true,
    plan: user.plan,
    credits: user.credits,
    usageCount: user.usage.length,
  });
}
