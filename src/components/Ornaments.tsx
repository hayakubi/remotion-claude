import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TAU } from "../utils";
import type { LnyTheme } from "../backgrounds";

// Ornamen latar full-frame (koordinat 4K). Semua gerakan periodik agar loop mulus.
const W = 3840;
const H = 2160;

const CLOUD =
  "M0,0 C-30,-10 -40,-50 -5,-60 C5,-100 60,-110 80,-70 C100,-100 160,-80 150,-30 C190,-20 180,30 140,30 L-10,30 C-40,30 -40,5 0,0 Z";

const star = (r: number) => {
  const k = r * 0.12;
  return `M0,${-r} C${k},${-k} ${k},${-k} ${r},0 C${k},${k} ${k},${k} 0,${r} C${-k},${k} ${-k},${k} ${-r},0 C${-k},${-k} ${-k},${-k} 0,${-r} Z`;
};

const Lantern: React.FC<{ x: number; y: number; s: number; a: number; color: string }> = ({ x, y, s, a, color }) => (
  <g transform={`rotate(${a} ${x} 0)`}>
    <line x1={x} y1={0} x2={x} y2={y - 100 * s} stroke={color} strokeWidth={6} />
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color}>
      <ellipse rx={70} ry={90} strokeWidth={8} />
      <ellipse rx={28} ry={90} strokeWidth={5} />
      <rect x={-40} y={-100} width={80} height={14} fill={color} />
      <rect x={-40} y={86} width={80} height={14} fill={color} />
      <line x1={0} y1={100} x2={0} y2={150} strokeWidth={6} />
      <circle cx={0} cy={164} r={12} fill={color} />
    </g>
  </g>
);

const SPARKLES: [number, number, number][] = [
  [200, 900, 36], [900, 200, 28], [3000, 240, 44], [3640, 900, 30],
  [3500, 1400, 36], [300, 1400, 28], [1000, 1980, 34], [2900, 1980, 30],
];

export const Ornaments: React.FC<{ theme: LnyTheme }> = ({ theme }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;
  const sway = (phase: number, amp: number) => amp * Math.sin(TAU * u + phase);
  const c = theme.accent;

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }} opacity={0.85}>
      <Lantern x={330} y={420} s={1} a={sway(0, 4)} color={c} />
      <Lantern x={560} y={250} s={0.7} a={sway(1.2, 5)} color={c} />
      <Lantern x={W - 330} y={420} s={1} a={sway(2.4, 4)} color={c} />
      <Lantern x={W - 560} y={250} s={0.7} a={sway(3.6, 5)} color={c} />

      <g transform={`translate(${330 + sway(0.5, 10)} ${1760 + sway(1, 5)}) scale(1.2)`} fill="none" stroke={c} strokeWidth={10}>
        <path d={CLOUD} />
      </g>
      <g transform={`translate(${W - 430 + sway(2, 10)} ${1760 + sway(3, 5)}) scale(-1.2 1.2)`} fill="none" stroke={c} strokeWidth={10}>
        <path d={CLOUD} />
      </g>

      {SPARKLES.map(([x, y, r], i) => {
        const k = 0.6 + 0.4 * Math.sin(TAU * 2 * u + i * 0.9);
        return (
          <path key={i} d={star(r)} fill={i % 2 ? theme.soft : c} transform={`translate(${x} ${y}) scale(${k})`} />
        );
      })}
    </svg>
  );
};
