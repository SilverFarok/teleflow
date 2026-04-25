"use client";

import { AdminShell } from "@/components/admin-shell";
import { ErrorPanel } from "@/components/error-panel";
import { PageHeader } from "@/components/page-header";

export default function SettingsError({ error }: { error: Error }) {
  return (
    <AdminShell>
      <PageHeader title="Settings" description="Configure the assistant prompt and response behavior." />
      <ErrorPanel message={error.message} />
    </AdminShell>
  );
}
