export type MessageRecord = {
  id: string;
  telegram_user_id: string;
  username: string | null;
  user_message: string;
  bot_response: string | null;
  created_at: string;
};

export type SettingsRecord = {
  id: number;
  system_prompt: string;
  auto_reply_enabled: boolean;
  fallback_message: string;
  max_response_length: number;
  updated_at: string;
};

export type UserRecord = {
  id: string;
  telegram_user_id: string;
  username: string | null;
  first_seen_at: string;
};

export type DashboardStats = {
  totalMessages: number;
  totalUsers: number;
  autoReplyEnabled: boolean;
};

export type SettingsInput = {
  system_prompt: string;
  auto_reply_enabled: boolean;
  fallback_message: string;
  max_response_length: number;
};
