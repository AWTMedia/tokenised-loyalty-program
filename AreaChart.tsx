import React from "react";
type Point = { x: number; y: number };
export default function AreaChart({
  seriesA,
  seriesB,
  width = 720,
  height = 260,
  labels = ["Traditional", "Tokenized"]
}: {
  seriesA: Point[];
  seriesB: Point[];
  width?: number;
  height?: number;
  labels?: [string, string] | string[];
}) {
  const padding = { top: 10, right: 16, bottom: 28, left: 56 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;

  const xs = [...seriesA, ...seriesB].map((d) => d.x);
  const ys = [...seriesA, ...seriesB].map((d) => d.y);
  const xMin = Math.min(...xs), xMax = Math.max(...xs);
  const yMin = Math.min(...ys), yMax = Math.max(...ys);

  const xScale = (x: number) => padding.left + ((x - xMin) / (xMax - xMin || 1)) * innerW;
  const yScale = (y: number) => padding.top + innerH - ((y - yMin) / (yMax - yMin || 1)) * innerH;

  const toPath = (data: Point[]) => data.map((d, i) => `${i === 0 ? "M" : "L"} ${xScale(d.x)} ${yScale(d.y)}`).join(" ");
  const pathA = toPath(seriesA);
  const pathB = toPath(seriesB);

  const yTicks = 4;
  const grid = Array.from({ length: yTicks + 1 }, (_, i) => {
    const t = i / yTicks;
    const yVal = yMin + t * (yMax - yMin);
    const y = yScale(yVal);
    return { y, label: yVal.toFixed(0) };
  });

  return (
    <svg width={width} height={height} className="w-full">
      {grid.map((g, i) => (
        <g key={i}>
          <line x1={padding.left} x2={width - padding.right} y1={g.y} y2={g.y} stroke="#e2e8f0" />
          <text x={padding.left - 8} y={g.y} textAnchor="end" dominantBaseline="middle" fontSize="11" fill="#475569">
            {g.label}
          </text>
        </g>
      ))}
      <path d={`${pathA} L ${xScale(seriesA[seriesA.length-1].x)} ${yScale(yMin)} L ${xScale(seriesA[0].x)} ${yScale(yMin)} Z`} fill="#e0f2fe" stroke="#0ea5e9" />
      <path d={`${pathB} L ${xScale(seriesB[seriesB.length-1].x)} ${yScale(yMin)} L ${xScale(seriesB[0].x)} ${yScale(yMin)} Z`} fill="#dcfce7" stroke="#22c55e" />
      <g>
        <rect x={width - 180} y={12} width="8" height="8" fill="#e0f2fe" stroke="#0ea5e9" />
        <text x={width - 166} y={20} fontSize="12" fill="#475569">{Array.isArray(labels) ? labels[0] : "Series A"}</text>
        <rect x={width - 180} y={32} width="8" height="8" fill="#dcfce7" stroke="#22c55e" />
        <text x={width - 166} y={40} fontSize="12" fill="#475569">{Array.isArray(labels) ? labels[1] : "Series B"}</text>
      </g>
    </svg>
  );
}