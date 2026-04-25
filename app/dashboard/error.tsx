"use client";

import { AdminShell } from "@/components/admin-shell";
import { ErrorPanel } from "@/components/error-panel";
import { PageHeader } from "@/components/page-header";

export default function DashboardError({ error }: { error: Error }) {
  return (
    <AdminShell>
      <PageHeader title="Dashboard" description="Monitor bot activity and recent conversations." />
      <ErrorPanel message={error.message} />
    </AdminShell>
  );
}
