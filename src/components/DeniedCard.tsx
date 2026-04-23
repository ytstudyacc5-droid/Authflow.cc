interface DeniedCardProps {
  reason: "email" | "ip" | "unknown";
}

export default function DeniedCard({ reason }: DeniedCardProps) {
  const message =
    reason === "email"
      ? "Your account email has been flagged in the authflow.cc global security database."
      : reason === "ip"
      ? "Your IP address has been flagged in the authflow.cc global security database."
      : "Your verification request has been blocked by authflow.cc security controls.";

  return (
    <div className="mx-auto w-full max-w-3xl rounded-2xl border border-red-800/70 bg-black/40 p-10 text-center shadow-2xl shadow-red-900/30">
      <h1 className="glitch-text text-5xl font-black uppercase tracking-wider text-red-500 sm:text-7xl">
        Access Denied
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-base text-red-100/90">{message}</p>
      <p className="mt-5 text-sm text-red-300/70">This incident has been logged.</p>
    </div>
  );
}
