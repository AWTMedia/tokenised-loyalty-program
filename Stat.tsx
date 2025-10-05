export function Stat({ label, value }: { label: string; value: string | number; }) {
  return (
    <div className="rounded-xl border border-line p-4">
      <div className="text-xs uppercase tracking-wide text-soft">{label}</div>
      <div className="mt-1 text-xl font-semibold text-ink">{value}</div>
    </div>
  );
}