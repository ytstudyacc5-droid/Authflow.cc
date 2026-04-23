"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin() {
    setLoading(true);
    setError("");

    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/admin");
    } else {
      setError("Invalid password. Access denied.");
    }
    setLoading(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-dark">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md rounded-2xl border border-brand-border bg-brand-surface p-10 shadow-2xl shadow-brand-primary/10"
      >
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-black tracking-tight">
            <span className="text-brand-primary">authflow</span>.cc
          </h1>
          <p className="mt-1 text-sm text-brand-muted">Admin Panel — Restricted Access</p>
        </div>

        <div className="space-y-4">
          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            className="w-full rounded-lg border border-brand-border bg-brand-dark px-4 py-3 text-white outline-none transition focus:border-brand-primary"
          />
          {error ? <p className="text-center text-sm text-brand-secondary">{error}</p> : null}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full rounded-lg bg-brand-primary py-3 font-bold text-white shadow-lg shadow-brand-primary/30 transition hover:bg-brand-primary/80 disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Access Admin Panel"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
