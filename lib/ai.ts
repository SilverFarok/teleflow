import OpenAI from "openai";
import { getOptionalEnv, getRequiredEnv } from "@/lib/env";

const DEFAULT_MODEL = "gpt-4o-mini";

export async function generateAiResponse(input: {
  systemPrompt: string;
  userMessage: string;
  maxResponseLength: number;
}) {
  const client = new OpenAI({
    apiKey: getRequiredEnv("OPENAI_API_KEY"),
    baseURL: getOptionalEnv("OPENAI_BASE_URL") || undefined
  });

  const completion = await client.chat.completions.create({
    model: getOptionalEnv("OPENAI_MODEL") || DEFAULT_MODEL,
    messages: [
      {
        role: "system",
        content: `${input.systemPrompt}\n\nKeep the response under ${input.maxResponseLength} characters.`
      },
      {
        role: "user",
        content: input.userMessage
      }
    ],
    max_tokens: Math.max(80, Math.ceil(input.maxResponseLength / 3)),
    temperature: 0.7
  });

  const response = completion.choices[0]?.message?.content?.trim();

  if (!response) {
    throw new Error("AI provider returned an empty response.");
  }

  return response.slice(0, input.maxResponseLength);
}
