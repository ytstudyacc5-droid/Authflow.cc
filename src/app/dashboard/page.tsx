import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const guilds = await prisma.guild.findMany({
    where: { ownerUserId: user.id },
    include: { _count: { select: { users: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-6 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">Customer Panel</h1>
          <p className="text-brand-muted">Signed in as {user.email}</p>
        </div>
        <form action="/api/account/logout" method="POST">
          <button type="submit" className="rounded-md border border-brand-border px-4 py-2 text-sm">
            Logout
          </button>
        </form>
      </div>

      <div className="rounded-xl border border-brand-border bg-brand-surface p-6">
        <h2 className="text-xl font-bold">Your Servers</h2>
        <p className="mt-1 text-sm text-brand-muted">
          You can only configure servers owned by your account.
        </p>
        <div className="mt-5 space-y-3">
          {guilds.length === 0 ? (
            <p className="text-sm text-brand-muted">No servers linked yet.</p>
          ) : (
            guilds.map((g) => (
              <div key={g.id} className="rounded-lg border border-brand-border/70 p-4">
                <p className="font-semibold">{g.name}</p>
                <p className="font-mono text-xs text-brand-muted">{g.id}</p>
                <p className="mt-1 text-sm text-brand-accent">{g._count.users} verified users</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
