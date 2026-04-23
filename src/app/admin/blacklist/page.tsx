import BlacklistTable from "@/components/BlacklistTable";
import { prisma } from "@/lib/prisma";

export default async function BlacklistPage() {
  const [emails, ips] = await Promise.all([
    prisma.blacklistedEmail.findMany({ orderBy: { addedAt: "desc" } }),
    prisma.blacklistedIp.findMany({ orderBy: { addedAt: "desc" } }),
  ]);

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-black">Blacklist Manager</h2>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <BlacklistTable
          title="Blacklisted Emails"
          rows={emails.map((e) => ({
            id: e.id,
            value: e.email,
            reason: e.reason,
            addedAt: new Date(e.addedAt).toLocaleString(),
          }))}
        />
        <BlacklistTable
          title="Blacklisted IPs"
          rows={ips.map((e) => ({
            id: e.id,
            value: e.ipAddress,
            reason: e.reason,
            addedAt: new Date(e.addedAt).toLocaleString(),
          }))}
        />
      </div>
      <p className="text-sm text-brand-muted">
        Use API endpoints to add/remove entries: `/api/blacklist/email` and `/api/blacklist/ip`.
      </p>
    </div>
  );
}
