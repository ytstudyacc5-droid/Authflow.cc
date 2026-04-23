import MemberTable from "@/components/MemberTable";
import PullMembersButton from "@/components/PullMembersButton";
import { prisma } from "@/lib/prisma";

export default async function MembersPage() {
  const guilds = await prisma.guild.findMany({
    include: { _count: { select: { users: true } } },
  });

  const members = await prisma.verifiedUser.findMany({
    orderBy: { verifiedAt: "desc" },
    take: 200,
  });

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-black">Members & Pull</h2>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {guilds.map((guild) => (
          <div key={guild.id} className="space-y-4 rounded-xl border border-brand-border bg-brand-surface p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-bold">{guild.name}</p>
                <p className="font-mono text-sm text-brand-muted">{guild.id}</p>
                <p className="mt-1 text-sm text-brand-accent">
                  {guild._count.users} verified member{guild._count.users !== 1 ? "s" : ""}
                </p>
              </div>
              <PullMembersButton guildId={guild.id} memberCount={guild._count.users} />
            </div>
          </div>
        ))}
      </div>
      <div>
        <h3 className="mb-3 text-xl font-bold">All Verified Members (latest 200)</h3>
        <MemberTable members={members} />
      </div>
    </div>
  );
}
