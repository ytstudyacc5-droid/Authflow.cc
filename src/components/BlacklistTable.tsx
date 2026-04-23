type BlacklistRow = {
  id: string;
  value: string;
  reason?: string | null;
  addedAt: string;
};

interface BlacklistTableProps {
  title: string;
  rows: BlacklistRow[];
}

export default function BlacklistTable({ title, rows }: BlacklistTableProps) {
  return (
    <div className="rounded-xl border border-brand-border bg-brand-surface">
      <div className="border-b border-brand-border px-4 py-3">
        <h3 className="font-bold">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-brand-muted">
            <tr>
              <th className="px-4 py-3">Value</th>
              <th className="px-4 py-3">Reason</th>
              <th className="px-4 py-3">Added</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-brand-border/60">
                <td className="px-4 py-3 font-mono text-xs">{row.value}</td>
                <td className="px-4 py-3 text-brand-muted">{row.reason ?? "—"}</td>
                <td className="px-4 py-3 text-brand-muted text-xs">{row.addedAt}</td>
              </tr>
            ))}
            {rows.length === 0 ? (
              <tr>
                <td className="px-4 py-4 text-brand-muted" colSpan={3}>
                  No entries found.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
