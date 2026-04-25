import { AdminShell } from "@/components/admin-shell";
import { LoadingPanel } from "@/components/loading-panel";
import { PageHeader } from "@/components/page-header";

export default function MessagesLoading() {
  return (
    <AdminShell>
      <PageHeader title="Messages" description="Review Telegram user messages and bot responses." />
      <LoadingPanel label="Loading messages..." />
    </AdminShell>
  );
}
