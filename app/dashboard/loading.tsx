import { AdminShell } from "@/components/admin-shell";
import { LoadingPanel } from "@/components/loading-panel";
import { PageHeader } from "@/components/page-header";

export default function DashboardLoading() {
  return (
    <AdminShell>
      <PageHeader title="Dashboard" description="Monitor bot activity and recent conversations." />
      <LoadingPanel label="Loading dashboard data..." />
    </AdminShell>
  );
}
