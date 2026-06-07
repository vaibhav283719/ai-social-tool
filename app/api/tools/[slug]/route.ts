import { NextRequest, NextResponse } from "next/server";
import { addUsage, consumeCredits } from "@/lib/demo-store";
import { convertRecordsToCsv, convertRecordsToExcelBase64 } from "@/lib/export";
import { generateAiText } from "@/lib/openai";
import { enforceRateLimit } from "@/lib/rate-limit";
import { TOOL_BY_SLUG } from "@/lib/tool-catalog";
import { toolRequestSchema } from "@/lib/validators";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const params = await context.params;
  const tool = TOOL_BY_SLUG[params.slug];
  if (!tool) {
    return NextResponse.json({ success: false, error: "Unknown tool" }, { status: 404 });
  }

  const limiter = enforceRateLimit(`tool:${params.slug}:demo-user`, 20);
  if (!limiter.allowed) {
    return NextResponse.json({ success: false, error: "Rate limit exceeded" }, { status: 429 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = toolRequestSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ success: false, error: parsed.error.flatten() }, { status: 400 });
  }

  if (!consumeCredits(tool.creditsCost)) {
    return NextResponse.json({ success: false, error: "Not enough credits" }, { status: 402 });
  }

  const { prompt, niche, platform, outputFormat } = parsed.data;
  const textResult = await generateAiText(
    `Tool: ${tool.name}
Platform: ${platform ?? "general"}
Niche: ${niche ?? "general"}
Prompt: ${prompt}`,
    `${tool.name} completed for prompt: "${prompt}". Use this output as a production-ready starting point and customize tone/platform details before publishing.`,
  );

  const structuredResult = [
    {
      tool: tool.slug,
      name: tool.name,
      category: tool.category,
      creditsCost: tool.creditsCost,
      prompt,
      niche: niche ?? "general",
      platform: platform ?? "general",
      timestamp: new Date().toISOString(),
    },
  ];

  addUsage({
    tool: tool.name,
    createdAt: new Date().toISOString(),
    creditsSpent: tool.creditsCost,
    prompt,
  });

  if (outputFormat === "csv") {
    return NextResponse.json({ success: true, format: "csv", data: convertRecordsToCsv(structuredResult), textResult, structuredResult });
  }

  if (outputFormat === "excel") {
    return NextResponse.json({ success: true, format: "excel", data: convertRecordsToExcelBase64(structuredResult), textResult, structuredResult });
  }

  return NextResponse.json({ success: true, data: { textResult, structuredResult } });
}
