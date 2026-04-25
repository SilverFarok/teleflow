import { AdminShell } from "@/components/admin-shell";
import { LoadingPanel } from "@/components/loading-panel";
import { PageHeader } from "@/components/page-header";

export default function SettingsLoading() {
  return (
    <AdminShell>
      <PageHeader title="Settings" description="Configure the assistant prompt and response behavior." />
      <LoadingPanel label="Loading settings..." />
    </AdminShell>
  );
}
