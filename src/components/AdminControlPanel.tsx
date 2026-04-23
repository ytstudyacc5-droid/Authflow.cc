"use client";

import { useState } from "react";

interface AdminUserItem {
  id: string;
  email: string;
  createdAt: string;
  _count: { guilds: number };
}

interface AdminGuildItem {
  id: string;
  name: string;
  createdAt: string;
  _count: { users: number; logs: number; pullLogs: number };
  ownerUser: { id: string; email: string } | null;
}

export default function AdminControlPanel() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<AdminUserItem[]>([]);
  const [guilds, setGuilds] = useState<AdminGuildItem[]>([]);
  const [newPassword, setNewPassword] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [status, setStatus] = useState("");

  async function searchAll() {
    setStatus("Searching...");
    const [uRes, gRes] = await Promise.all([
      fetch(`/api/admin/users?q=${encodeURIComponent(query)}`),
      fetch(`/api/admin/guilds?q=${encodeURIComponent(query)}`),
    ]);
    const uData = (await uRes.json()) as AdminUserItem[];
    const gData = (await gRes.json()) as AdminGuildItem[];
    setUsers(Array.isArray(uData) ? uData : []);
    setGuilds(Array.isArray(gData) ? gData : []);
    setStatus("Search complete.");
  }

  async function changePassword() {
    if (!selectedUserId || newPassword.length < 8) return;
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: selectedUserId, newPassword }),
    });
    setStatus(res.ok ? "Password updated." : "Password update failed.");
  }

  async function deleteGuild(guildId: string) {
    const ok = window.confirm("Delete this server? A backup snapshot will be saved first.");
    if (!ok) return;
    const res = await fetch("/api/admin/guilds", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guildId }),
    });
    setStatus(res.ok ? "Server deleted with backup." : "Server delete failed.");
    await searchAll();
  }

  return (
    <section className="space-y-6 rounded-xl border border-brand-border bg-brand-surface p-6">
      <h3 className="text-xl font-bold">Owner Controls</h3>
      <div className="flex flex-wrap gap-3">
        <input
          className="min-w-64 rounded-md border border-brand-border bg-brand-dark px-3 py-2"
          placeholder="Search users/servers"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={searchAll} className="rounded-md bg-brand-primary px-4 py-2 text-sm font-bold">
          Search
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          <h4 className="font-semibold">Accounts</h4>
          {users.map((u) => (
            <label key={u.id} className="flex cursor-pointer items-center justify-between rounded-md border border-brand-border/60 p-3">
              <span>
                <span className="block text-sm">{u.email}</span>
                <span className="text-xs text-brand-muted">{u._count.guilds} servers</span>
              </span>
              <input type="radio" name="selectedUser" onChange={() => setSelectedUserId(u.id)} />
            </label>
          ))}
          <div className="flex gap-2">
            <input
              className="flex-1 rounded-md border border-brand-border bg-brand-dark px-3 py-2 text-sm"
              placeholder="New password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <button onClick={changePassword} className="rounded-md border border-brand-border px-3 py-2 text-sm">
              Change
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold">Servers</h4>
          {guilds.map((g) => (
            <div key={g.id} className="rounded-md border border-brand-border/60 p-3">
              <p className="font-medium">{g.name}</p>
              <p className="font-mono text-xs text-brand-muted">{g.id}</p>
              <p className="text-xs text-brand-muted">
                Owner: {g.ownerUser?.email ?? "unassigned"} | Users: {g._count.users}
              </p>
              <button
                onClick={() => deleteGuild(g.id)}
                className="mt-2 rounded-md border border-red-500/60 px-3 py-1 text-xs text-red-300"
              >
                Delete Server (with backup)
              </button>
            </div>
          ))}
        </div>
      </div>
      {status ? <p className="text-sm text-brand-accent">{status}</p> : null}
    </section>
  );
}
