"use server";

import { revalidatePath } from "next/cache";
import { updateSettings } from "@/lib/db";

export async function saveSettingsAction(formData: FormData) {
  const systemPrompt = String(formData.get("system_prompt") || "").trim();
  const fallbackMessage = String(formData.get("fallback_message") || "").trim();
  const maxResponseLength = Number(formData.get("max_response_length"));

  if (!systemPrompt || !fallbackMessage) {
    throw new Error("System prompt and fallback message are required.");
  }

  if (!Number.isFinite(maxResponseLength) || maxResponseLength < 100 || maxResponseLength > 4000) {
    throw new Error("Max response length must be between 100 and 4000.");
  }

  await updateSettings({
    system_prompt: systemPrompt,
    auto_reply_enabled: formData.get("auto_reply_enabled") === "on",
    fallback_message: fallbackMessage,
    max_response_length: maxResponseLength
  });

  revalidatePath("/settings");
  revalidatePath("/dashboard");
}
