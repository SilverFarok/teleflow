import type { SettingsRecord } from "@/types/database";

export const DEFAULT_SETTINGS: Omit<SettingsRecord, "updated_at"> = {
  id: 1,
  system_prompt:
    "You are a helpful Telegram AI assistant. Reply clearly, briefly, and in the user's language.",
  auto_reply_enabled: true,
  fallback_message: "Sorry, I could not generate a response right now. Please try again later.",
  max_response_length: 700
};
