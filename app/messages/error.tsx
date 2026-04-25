"use client";

import { AdminShell } from "@/components/admin-shell";
import { ErrorPanel } from "@/components/error-panel";
import { PageHeader } from "@/components/page-header";

export default function MessagesError({ error }: { error: Error }) {
  return (
    <AdminShell>
      <PageHeader title="Messages" description="Review Telegram user messages and bot responses." />
      <ErrorPanel message={error.message} />
    </AdminShell>
  );
}
