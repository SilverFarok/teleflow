import { AdminShell } from "@/components/admin-shell";
import { EmptyState } from "@/components/empty-state";
import { MessageTable } from "@/components/message-table";
import { PageHeader } from "@/components/page-header";
import { getDashboardData } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const { stats, latestMessages } = await getDashboardData();

  return (
    <AdminShell>
      <PageHeader title="Dashboard" description="Monitor bot activity and recent conversations." />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Messages" value={stats.totalMessages.toLocaleString()} />
        <StatCard label="Users" value={stats.totalUsers.toLocaleString()} />
        <StatCard label="Auto reply" value={stats.autoReplyEnabled ? "On" : "Off"} />
      </div>
      <div className="mt-6">
        <h2 className="text-base font-semibold text-ink">Latest conversations</h2>
        <div className="mt-3">
          {latestMessages.length > 0 ? (
            <MessageTable messages={latestMessages} />
          ) : (
            <EmptyState
              title="No conversations yet"
              description="Once Telegram users message your bot, the newest conversations will appear here."
            />
          )}
        </div>
      </div>
    </AdminShell>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded border border-line bg-white p-5 shadow-soft">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-ink">{value}</p>
    </div>
  );
}
