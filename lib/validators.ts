import { z } from "zod";

export const toolRequestSchema = z.object({
  prompt: z.string().min(3).max(4000),
  niche: z.string().max(120).optional(),
  platform: z.string().max(80).optional(),
  outputFormat: z.enum(["json", "csv", "excel"]).default("json"),
});

export const supportTicketSchema = z.object({
  subject: z.string().min(3).max(120),
  message: z.string().min(10).max(4000),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
});
