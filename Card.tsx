import { PropsWithChildren } from "react";

export default function Card({ children }: PropsWithChildren) {
  return <div className="rounded-xl2 border border-line bg-white shadow-soft">{children}</div>;
}

export function CardBody({ children }: PropsWithChildren) {
  return <div className="p-5 sm:p-6">{children}</div>;
}

export function CardHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="border-b border-line p-5 sm:p-6">
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      {subtitle && <p className="mt-1 text-sm text-soft">{subtitle}</p>}
    </div>
  );
}