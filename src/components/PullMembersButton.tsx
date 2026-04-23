"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

interface PullResult {
  stats: {
    total: number;
    success: number;
    failed: number;
    skipped: number;
    duration: string;
  };
  errors?: { discordId: string; error: string }[];
}

interface Props {
  guildId: string;
  memberCount: number;
}

export default function PullMembersButton({ guildId, memberCount }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [result, setResult] = useState<PullResult | null>(null);
  const [errMsg, setErrMsg] = useState("");

  const estimatedSeconds = Math.ceil(memberCount * 1.2);

  async function handlePull() {
    if (memberCount === 0) return;
    const confirmed = window.confirm(
      `Pull ${memberCount} member${memberCount !== 1 ? "s" : ""}?\nEstimated time: ~${estimatedSeconds}s`
    );
    if (!confirmed) return;

    setStatus("loading");
    setResult(null);
    setErrMsg("");

    try {
      const res = await fetch("/api/admin/pull", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guildId }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setErrMsg(data.error ?? "Pull failed");
        setStatus("error");
        return;
      }

      setResult((await res.json()) as PullResult);
      setStatus("done");
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : "Network error");
      setStatus("error");
    }
  }

  return (
    <div className="flex flex-col items-end gap-3">
      <button
        onClick={handlePull}
        disabled={status === "loading" || memberCount === 0}
        className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-brand-primary/30 transition hover:bg-brand-primary/80 disabled:opacity-50"
      >
        {status === "loading" ? "Pulling Members..." : "Pull Members"}
      </button>

      <AnimatePresence>
        {status === "done" && result ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="w-64 rounded-lg border border-brand-accent/40 bg-brand-dark p-4 text-xs"
          >
            <p className="mb-2 font-bold text-brand-accent">Pull Complete</p>
            <p>Total: {result.stats.total}</p>
            <p>Success: {result.stats.success}</p>
            <p>Failed: {result.stats.failed}</p>
            <p>Skipped: {result.stats.skipped}</p>
            <p>Time: {result.stats.duration}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
      {status === "error" ? (
        <div className="w-64 rounded-lg border border-red-500/40 bg-brand-dark p-4 text-xs text-red-300">
          {errMsg}
        </div>
      ) : null}
    </div>
  );
}
