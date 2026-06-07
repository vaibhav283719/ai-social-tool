import { NextResponse } from "next/server";
import { TOOL_DEFINITIONS } from "@/lib/tool-catalog";

export async function GET() {
  return NextResponse.json({
    success: true,
    users: 1,
    activeTools: TOOL_DEFINITIONS.length,
    supportTicketsOpen: 0,
    flaggedItems: 0,
  });
}
