import { ReactNode } from "react";

export default function Table({
  columns,
  rows
}: {
  columns: { key: string; header: string; align?: "left" | "right" }[];
  rows: Record<string, ReactNode>[];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-brand-50 text-ink">
            {columns.map((c) => (
              <th key={c.key} className={`border border-line px-3 py-2 ${c.align === "right" ? "text-right" : "text-left"}`}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="hover:bg-slate-50">
              {columns.map((c) => (
                <td key={c.key} className={`border border-line px-3 py-2 ${c.align === "right" ? "text-right" : "text-left"}`}>
                  {r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}