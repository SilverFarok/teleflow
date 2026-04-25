import { getRequiredEnv } from "@/lib/env";
import type { ParsedTelegramMessage, TelegramUpdate } from "@/types/telegram";

export function parseTelegramUpdate(update: TelegramUpdate): ParsedTelegramMessage | null {
  const message = update.message;

  if (!message?.text || !message.from) {
    return null;
  }

  return {
    chatId: message.chat.id,
    telegramUserId: String(message.from.id),
    username: message.from.username || null,
    text: message.text,
    timestamp: new Date(message.date * 1000)
  };
}

export async function sendTelegramMessage(chatId: number, text: string) {
  const token = getRequiredEnv("TELEGRAM_BOT_TOKEN");
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Telegram sendMessage failed: ${response.status} ${errorText}`);
  }

  return response.json();
}
