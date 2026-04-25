import { AdminShell } from "@/components/admin-shell";
import { PageHeader } from "@/components/page-header";
import { SettingsForm } from "@/components/settings-form";
import { getSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const settings = await getSettings();

  return (
    <AdminShell>
      <PageHeader title="Settings" description="Configure the assistant prompt and response behavior." />
      <SettingsForm settings={settings} />
    </AdminShell>
  );
}
