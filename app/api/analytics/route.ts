import { NextResponse } from "next/server";
import { getDemoUser } from "@/lib/demo-store";

export async function GET() {
  const usage = getDemoUser().usage;
  return NextResponse.json({
    success: true,
    realtime: {
      totalRequests: usage.length,
      latestRequestAt: usage[0]?.createdAt ?? null,
      engagementRate: usage.length ? 68 : 0,
      topCampaign: usage[0]?.tool ?? "No campaign yet",
    },
  });
}
