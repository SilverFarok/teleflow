import { AdminShell } from "@/components/admin-shell";
import { EmptyState } from "@/components/empty-state";
import { MessageTable } from "@/components/message-table";
import { PageHeader } from "@/components/page-header";
import { getMessages } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const messages = await getMessages();

  return (
    <AdminShell>
      <PageHeader title="Messages" description="Review Telegram user messages and bot responses." />
      {messages.length > 0 ? (
        <MessageTable messages={messages} />
      ) : (
        <EmptyState
          title="No messages yet"
          description="Connect the Telegram webhook and send a message to your bot to populate this page."
        />
      )}
    </AdminShell>
  );
}
