import { prisma } from "@/lib/prisma";
import AdminControlPanel from "@/components/AdminControlPanel";

export default async function AdminDashboard() {
  const [totalVerified, totalLogs, blacklistedEmails, blacklistedIps, recentLogs, pullLogs] =
    await Promise.all([
      prisma.verifiedUser.count(),
      prisma.verificationLog.count(),
      prisma.blacklistedEmail.count(),
      prisma.blacklistedIp.count(),
      prisma.verificationLog.findMany({ take: 50, orderBy: { createdAt: "desc" } }),
      prisma.pullLog.findMany({ take: 5, orderBy: { startedAt: "desc" } }),
    ]);

  const statusColors: Record<string, string> = {
    SUCCESS: "bg-brand-accent",
    DENIED_BLACKLIST_EMAIL: "bg-brand-secondary",
    DENIED_BLACKLIST_IP: "bg-brand-secondary",
    FAILED_OAUTH: "bg-orange-500",
    FAILED_ROLE: "bg-orange-500",
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-black">Dashboard</h2>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Verified Members", value: totalVerified, color: "text-brand-accent" },
          { label: "Total Logs", value: totalLogs, color: "text-white" },
          { label: "Blocked Emails", value: blacklistedEmails, color: "text-brand-secondary" },
          { label: "Blocked IPs", value: blacklistedIps, color: "text-brand-secondary" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-brand-border bg-brand-surface p-5">
            <p className="text-sm text-brand-muted">{stat.label}</p>
            <p className={`mt-1 text-4xl font-black ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div>
        <h3 className="mb-3 text-xl font-bold">Recent Pull Operations</h3>
        <div className="overflow-x-auto rounded-xl border border-brand-border bg-brand-surface">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-brand-border text-brand-muted">
                <th className="px-4 py-3 text-left">Guild</th>
                <th className="px-4 py-3 text-left">Total</th>
                <th className="px-4 py-3 text-left">Success</th>
                <th className="px-4 py-3 text-left">Failed</th>
                <th className="px-4 py-3 text-left">Skipped</th>
              </tr>
            </thead>
            <tbody>
              {pullLogs.map((log) => (
                <tr key={log.id} className="border-b border-brand-border/40">
                  <td className="px-4 py-3 font-mono text-xs">{log.guildId}</td>
                  <td className="px-4 py-3">{log.totalMembers}</td>
                  <td className="px-4 py-3 text-brand-accent">{log.successCount}</td>
                  <td className="px-4 py-3 text-brand-secondary">{log.failedCount}</td>
                  <td className="px-4 py-3 text-orange-400">{log.skippedCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-xl font-bold">Recent Verification Logs</h3>
        <div className="overflow-x-auto rounded-xl border border-brand-border bg-brand-surface">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-brand-border text-brand-muted">
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Discord ID</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">IP</th>
              </tr>
            </thead>
            <tbody>
              {recentLogs.map((log) => (
                <tr key={log.id} className="border-b border-brand-border/40">
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${statusColors[log.status] ?? "bg-gray-500"}`} />
                      <span className="font-mono text-xs">{log.status}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{log.discordId ?? "—"}</td>
                  <td className="px-4 py-3 text-xs">{log.email ?? "—"}</td>
                  <td className="px-4 py-3 font-mono text-xs">{log.ipAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AdminControlPanel />
    </div>
  );
}
