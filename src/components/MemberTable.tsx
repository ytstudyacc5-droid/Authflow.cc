import { VerifiedUser } from "@prisma/client";

interface MemberTableProps {
  members: VerifiedUser[];
}

export default function MemberTable({ members }: MemberTableProps) {
  return (
    <div className="rounded-xl border border-brand-border bg-brand-surface overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-brand-border text-brand-muted">
            <th className="px-4 py-3 text-left">User</th>
            <th className="px-4 py-3 text-left">Discord ID</th>
            <th className="px-4 py-3 text-left">Email</th>
            <th className="px-4 py-3 text-left">Last IP</th>
            <th className="px-4 py-3 text-left">Pull Status</th>
            <th className="px-4 py-3 text-left">Verified</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.id} className="border-b border-brand-border/50">
              <td className="px-4 py-3">{m.username}#{m.discriminator}</td>
              <td className="px-4 py-3 font-mono text-xs">{m.discordId}</td>
              <td className="px-4 py-3">{m.email}</td>
              <td className="px-4 py-3 font-mono text-xs">{m.lastIp}</td>
              <td className="px-4 py-3">
                {m.pulled ? (
                  <span className="text-brand-accent">Pulled</span>
                ) : (
                  <span className="text-brand-muted">Not pulled</span>
                )}
              </td>
              <td className="px-4 py-3 text-xs text-brand-muted">
                {new Date(m.verifiedAt).toLocaleString()}
              </td>
            </tr>
          ))}
          {members.length === 0 ? (
            <tr>
              <td className="px-4 py-4 text-brand-muted" colSpan={6}>
                No verified members yet.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
