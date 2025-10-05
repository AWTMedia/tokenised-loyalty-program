import React from "react";

type Point = { x: number; y: number };
type Props = {
  data: Point[];
  width?: number;
  height?: number;
  yLabel?: string;
  xLabel?: string;
  formatY?: (y: number) => string;
  strokeWidth?: number;
};

export default function LineChart({
  data,
  width = 720,
  height = 260,
  yLabel,
  xLabel,
  formatY = (y) => String(y),
  strokeWidth = 2
}: Props) {
  const padding = { top: 10, right: 16, bottom: 28, left: 56 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;

  const xs = data.map((d) => d.x);
  const ys = data.map((d) => d.y);

  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const yMin = Math.min(...ys);
  const yMax = Math.max(...ys);

  const xScale = (x: number) =>
    padding.left + ((x - xMin) / (xMax - xMin || 1)) * innerW;
  const yScale = (y: number) =>
    padding.top + innerH - ((y - yMin) / (yMax - yMin || 1)) * innerH;

  const path = data
    .map((d, i) => `${i === 0 ? "M" : "L"} ${xScale(d.x)} ${yScale(d.y)}`)
    .join(" ");

  const yTicks = 4;
  const grid = Array.from({ length: yTicks + 1 }, (_, i) => {
    const t = i / yTicks;
    const yVal = yMin + t * (yMax - yMin);
    const y = yScale(yVal);
    return { y, label: formatY(yVal) };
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
      {yLabel && (
        <text x={12} y={padding.top} fontSize="12" fill="#475569">{`${yLabel}`}</text>
      )}
      {xLabel && (
        <text x={width / 2} y={height - 6} fontSize="12" fill="#475569" textAnchor="middle">
          {xLabel}
        </text>
      )}
      <path d={path} fill="none" stroke="#0ea5e9" strokeWidth={strokeWidth} />
      {data.map((d, i) => (
        <circle key={i} cx={xScale(d.x)} cy={yScale(d.y)} r={2.5} fill="#0ea5e9" />
      ))}
    </svg>
  );
}