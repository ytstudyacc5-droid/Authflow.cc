import VerifyButton from "@/components/VerifyButton";
import { prisma } from "@/lib/prisma";
import Image from "next/image";

interface VerifyPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function VerifyPage({ searchParams }: VerifyPageProps) {
  const params = await searchParams;
  const guildId = typeof params.guild === "string" ? params.guild : "";
  const error = typeof params.error === "string" ? params.error : "";

  const guild = guildId
    ? await prisma.guild.findUnique({ where: { id: guildId } })
    : null;

  return (
    <div className="spark-bg flex min-h-screen items-center justify-center px-6 py-10">
      <div className="glass-panel w-full max-w-4xl overflow-hidden rounded-3xl">
        <div className="grid items-center gap-8 p-8 md:grid-cols-2 md:p-10">
          <div>
            <h1 className="text-4xl font-black">
              Verify with <span className="text-brand-primary">authflow.cc</span>
            </h1>
            <p className="mt-2 text-brand-muted">
              {guild
                ? `Server: ${guild.name}`
                : "Provide ?guild=YOUR_GUILD_ID to start server-bound verification."}
            </p>
            {error ? (
              <div className="mt-5 rounded-lg border border-brand-secondary/40 bg-brand-secondary/10 p-3 text-sm text-brand-secondary">
                Error: {error}
              </div>
            ) : null}
            <div className="mt-8">
              {guildId ? <VerifyButton guildId={guildId} /> : null}
            </div>
          </div>
          <div className="floating">
            <Image
              src="/verify-portal.svg"
              alt="Verification portal visual"
              width={720}
              height={480}
              className="w-full rounded-2xl border border-brand-border/70"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
