import { createSupabaseServiceClient } from "@/lib/supabase";
import { DEFAULT_SETTINGS } from "@/lib/defaults";
import type {
  DashboardStats,
  MessageRecord,
  SettingsInput,
  SettingsRecord
} from "@/types/database";

export async function getSettings(): Promise<SettingsRecord> {
  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase
    .from("settings")
    .select("*")
    .eq("id", DEFAULT_SETTINGS.id)
    .maybeSingle();

  if (error) {
    throw error;
  }

  if (data) {
    return data as SettingsRecord;
  }

  const { data: created, error: createError } = await supabase
    .from("settings")
    .insert(DEFAULT_SETTINGS)
    .select("*")
    .single();

  if (createError) {
    throw createError;
  }

  return created as SettingsRecord;
}

export async function updateSettings(input: SettingsInput): Promise<SettingsRecord> {
  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase
    .from("settings")
    .upsert({
      id: DEFAULT_SETTINGS.id,
      ...input,
      updated_at: new Date().toISOString()
    })
    .select("*")
    .single();

  if (error) {
    throw error;
  }

  return data as SettingsRecord;
}

export async function saveUser(telegramUserId: string, username: string | null) {
  const supabase = createSupabaseServiceClient();
  const { error } = await supabase.from("users").upsert(
    {
      telegram_user_id: telegramUserId,
      username
    },
    { onConflict: "telegram_user_id" }
  );

  if (error) {
    throw error;
  }
}

export async function saveMessage(input: {
  telegramUserId: string;
  username: string | null;
  userMessage: string;
  botResponse: string | null;
}) {
  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase
    .from("messages")
    .insert({
      telegram_user_id: input.telegramUserId,
      username: input.username,
      user_message: input.userMessage,
      bot_response: input.botResponse
    })
    .select("*")
    .single();

  if (error) {
    throw error;
  }

  return data as MessageRecord;
}

export async function getMessages(limit = 100): Promise<MessageRecord[]> {
  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw error;
  }

  return (data || []) as MessageRecord[];
}

export async function getDashboardData(): Promise<{
  stats: DashboardStats;
  latestMessages: MessageRecord[];
}> {
  const supabase = createSupabaseServiceClient();
  const [settings, messageCount, userCount, latestMessages] = await Promise.all([
    getSettings(),
    supabase.from("messages").select("id", { count: "exact", head: true }),
    supabase.from("users").select("id", { count: "exact", head: true }),
    supabase.from("messages").select("*").order("created_at", { ascending: false }).limit(5)
  ]);

  if (messageCount.error) {
    throw messageCount.error;
  }

  if (userCount.error) {
    throw userCount.error;
  }

  if (latestMessages.error) {
    throw latestMessages.error;
  }

  return {
    stats: {
      totalMessages: messageCount.count || 0,
      totalUsers: userCount.count || 0,
      autoReplyEnabled: settings.auto_reply_enabled
    },
    latestMessages: (latestMessages.data || []) as MessageRecord[]
  };
}
