"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit() {
    setLoading(true);
    setError("");
    const res = await fetch("/api/account/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error ?? "Login failed");
      setLoading(false);
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md rounded-xl border border-brand-border bg-brand-surface p-8">
        <h1 className="text-3xl font-black">Login</h1>
        <p className="mt-2 text-sm text-brand-muted">Access your authflow.cc customer panel.</p>
        <div className="mt-6 space-y-3">
          <input className="w-full rounded-md border border-brand-border bg-brand-dark px-3 py-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <input className="w-full rounded-md border border-brand-border bg-brand-dark px-3 py-2" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          {error ? <p className="text-sm text-brand-secondary">{error}</p> : null}
          <button onClick={submit} disabled={loading} className="w-full rounded-md bg-brand-primary py-2 font-bold">
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>
        <p className="mt-4 text-sm text-brand-muted">
          No account? <a href="/register" className="text-brand-accent">Register</a>
        </p>
      </div>
    </div>
  );
}
