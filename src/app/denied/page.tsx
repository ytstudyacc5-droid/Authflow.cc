import DeniedCard from "@/components/DeniedCard";

interface DeniedPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function DeniedPage({ searchParams }: DeniedPageProps) {
  const params = await searchParams;
  const reasonParam = typeof params.reason === "string" ? params.reason : "unknown";
  const reason = reasonParam === "email" || reasonParam === "ip" ? reasonParam : "unknown";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-[#250707] via-[#130505] to-black px-6">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background:repeating-linear-gradient(to_bottom,transparent_0px,transparent_2px,rgba(255,0,0,0.25)_3px,transparent_4px)]" />
      <div className="absolute top-10 animate-pulse text-red-500">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
        </svg>
      </div>
      <DeniedCard reason={reason} />
    </div>
  );
}
