import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;

export const openaiClient = apiKey
  ? new OpenAI({ apiKey })
  : null;

export async function generateAiText(prompt: string, fallback: string): Promise<string> {
  if (!openaiClient) {
    return fallback;
  }

  const completion = await openaiClient.responses.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    input: prompt,
  });

  return completion.output_text || fallback;
}
