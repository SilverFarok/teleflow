import { NextRequest, NextResponse } from "next/server";
import { generateAiResponse } from "@/lib/ai";
import { getSettings, saveMessage, saveUser } from "@/lib/db";
import { getOptionalEnv } from "@/lib/env";
import { parseTelegramUpdate, sendTelegramMessage } from "@/lib/telegram";
import type { TelegramUpdate } from "@/types/telegram";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const configuredSecret = getOptionalEnv("TELEGRAM_WEBHOOK_SECRET");
  const receivedSecret = request.headers.get("x-telegram-bot-api-secret-token");

  if (configuredSecret && receivedSecret !== configuredSecret) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let update: TelegramUpdate;

  try {
    update = (await request.json()) as TelegramUpdate;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsedMessage = parseTelegramUpdate(update);

  if (!parsedMessage) {
    return NextResponse.json({ ok: true, skipped: "Unsupported update" });
  }

  const settings = await getSettings();
  await saveUser(parsedMessage.telegramUserId, parsedMessage.username);

  if (!settings.auto_reply_enabled) {
    await saveMessage({
      telegramUserId: parsedMessage.telegramUserId,
      username: parsedMessage.username,
      userMessage: parsedMessage.text,
      botResponse: null
    });

    return NextResponse.json({ ok: true, autoReplyEnabled: false });
  }

  let botResponse = settings.fallback_message;

  try {
    botResponse = await generateAiResponse({
      systemPrompt: settings.system_prompt,
      userMessage: parsedMessage.text,
      maxResponseLength: settings.max_response_length
    });
  } catch (error) {
    console.error("AI response failed", error);
  }

  await sendTelegramMessage(parsedMessage.chatId, botResponse);
  await saveMessage({
    telegramUserId: parsedMessage.telegramUserId,
    username: parsedMessage.username,
    userMessage: parsedMessage.text,
    botResponse
  });

  return NextResponse.json({ ok: true });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    route: "telegram-webhook",
    message: "Use POST for Telegram webhook updates."
  });
}
