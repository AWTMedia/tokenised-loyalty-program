export default function Toggle({
  label,
  checked,
  onChange
}: {
  label: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm
        ${checked ? "border-brand-500 bg-brand-100 text-ink" : "border-line bg-white text-soft"}`}
      aria-pressed={checked}
    >
      <span className={`inline-block h-3 w-3 rounded-full ${checked ? "bg-brand-600" : "bg-line"}`} />
      {label}
    </button>
  );
}