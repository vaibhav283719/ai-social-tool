import { NextResponse } from "next/server";
import { TOOL_DEFINITIONS } from "@/lib/tool-catalog";

export async function GET() {
  return NextResponse.json({
    name: "AI Social Tool API",
    version: "1.0.0",
    endpoints: [
      { method: "POST", path: "/api/tools/:slug", description: "Run one of the 30+ social tools" },
      { method: "GET", path: "/api/credits", description: "Read current plan and credit balance" },
      { method: "POST", path: "/api/stripe/webhook", description: "Stripe webhook handler" },
      { method: "GET", path: "/api/admin", description: "Admin summary" },
      { method: "GET", path: "/api/analytics", description: "Platform analytics summary" },
    ],
    tools: TOOL_DEFINITIONS,
  });
}
