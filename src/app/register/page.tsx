"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit() {
    setLoading(true);
    setError("");
    const res = await fetch("/api/account/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error ?? "Registration failed");
      setLoading(false);
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md rounded-xl border border-brand-border bg-brand-surface p-8">
        <h1 className="text-3xl font-black">Register</h1>
        <p className="mt-2 text-sm text-brand-muted">Create your authflow.cc account.</p>
        <div className="mt-6 space-y-3">
          <input className="w-full rounded-md border border-brand-border bg-brand-dark px-3 py-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <input className="w-full rounded-md border border-brand-border bg-brand-dark px-3 py-2" placeholder="Password (min 8 chars)" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          {error ? <p className="text-sm text-brand-secondary">{error}</p> : null}
          <button onClick={submit} disabled={loading} className="w-full rounded-md bg-brand-primary py-2 font-bold">
            {loading ? "Creating account..." : "Register"}
          </button>
        </div>
        <p className="mt-4 text-sm text-brand-muted">
          Already have an account? <a href="/login" className="text-brand-accent">Login</a>
        </p>
      </div>
    </div>
  );
}
