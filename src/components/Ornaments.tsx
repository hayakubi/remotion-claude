import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TAU } from "../utils";
import type { LnyTheme } from "../backgrounds";

// Ornamen latar full-frame (koordinat 4K), satu set per palet. Semua gerakan periodik agar loop mulus.
const W = 3840;
const H = 3840; // ruang tata letak ornamen (viewBox); otomatis diskalakan ke ukuran kanvas
const DY = H - 2160;
// Posisi y: bagian atas tetap, bagian bawah ikut turun, bagian tengah bergeser proporsional.
const Y = (y: number) => Math.round(y + DY * Math.min(1, Math.max(0, (y - 600) / 1100)));
const CX = W / 2;
const CY = H / 2;

type P = { u: number; c: string; soft: string };

const star4 = (r: number) => {
  const k = r * 0.14;
  return `M0,${-r} C${k},${-k} ${k},${-k} ${r},0 C${k},${k} ${k},${k} 0,${r} C${-k},${k} ${-k},${k} ${-r},0 C${-k},${-k} ${-k},${-k} 0,${-r} Z`;
};

const Sparkle: React.FC<{ x: number; y: number; r: number; fill: string; u: number; i: number }> = ({ x, y, r, fill, u, i }) => {
  const k = 0.6 + 0.4 * Math.sin(TAU * 2 * u + i * 0.9);
  return <path d={star4(r)} fill={fill} transform={`translate(${x} ${y}) scale(${k})`} />;
};

const Dot: React.FC<{ x: number; y: number; r: number; fill: string; u: number; i: number }> = ({ x, y, r, fill, u, i }) => (
  <circle cx={x} cy={y} r={r * (0.7 + 0.3 * Math.sin(TAU * 3 * u + i * 1.7))} fill={fill} />
);

// Awan xiangyun: badan bergelombang + pusaran + ekor.
const CLOUD =
  "M-150,40 C-195,40 -195,-12 -150,-16 C-152,-62 -100,-78 -68,-46 C-56,-100 28,-108 44,-52 C72,-82 124,-58 106,-16 C152,-14 168,40 118,40 Z";
const SWIRL1 = "M-100,12 C-100,-14 -64,-14 -64,8 C-64,24 -88,26 -90,12";
const SWIRL2 = "M10,-8 C10,-34 48,-34 48,-12 C48,6 24,8 22,-6";
const TAIL = "M110,38 C180,44 250,20 330,-24 C260,24 190,40 110,22 Z";

const Cloud: React.FC<{
  x: number; y: number; s?: number; flip?: boolean; u: number; phase: number;
  fill?: string; stroke?: string; swirl?: string; sw?: number; tail?: boolean;
}> = ({ x, y, s = 1, flip, u, phase, fill = "none", stroke, swirl, sw = 7, tail }) => {
  const dx = 14 * Math.sin(TAU * u + phase);
  const dy = 8 * Math.sin(TAU * u + phase + 1.3);
  const sx = flip ? -s : s;
  return (
    <g transform={`translate(${x + dx} ${y + dy}) scale(${sx} ${s})`} stroke={stroke ?? "none"} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
      {tail && <path d={TAIL} fill={fill} />}
      <path d={CLOUD} fill={fill} />
      <g fill="none" stroke={swirl ?? stroke ?? "none"} strokeWidth={sw * 0.8}>
        <path d={SWIRL1} />
        <path d={SWIRL2} />
      </g>
    </g>
  );
};

// Lentera gantung dengan rumbai.
const Lantern: React.FC<{ x: number; y: number; s: number; a: number; c: string }> = ({ x, y, s, a, c }) => (
  <g transform={`rotate(${a} ${x} -40)`}>
    <line x1={x} y1={-40} x2={x} y2={y - 112 * s} stroke={c} strokeWidth={5} />
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeLinecap="round">
      <ellipse rx={74} ry={90} strokeWidth={5} />
      <ellipse rx={44} ry={90} strokeWidth={3.5} />
      <ellipse rx={16} ry={90} strokeWidth={3.5} />
      <rect x={-34} y={-112} width={68} height={22} rx={4} fill={c} stroke="none" />
      <rect x={-34} y={90} width={68} height={22} rx={4} fill={c} stroke="none" />
      <line x1={0} y1={112} x2={0} y2={150} strokeWidth={4} />
      <circle cx={0} cy={158} r={9} fill={c} stroke="none" />
      {[-24, -12, 0, 12, 24].map((d) => (
        <line key={d} x1={d * 0.2} y1={166} x2={d} y2={232} strokeWidth={3.5} />
      ))}
    </g>
  </g>
);

const Burst: React.FC<{ x: number; y: number; r: number; n: number; c: string; u: number; phase: number }> = ({ x, y, r, n, c, u, phase }) => {
  const k = 0.75 + 0.25 * Math.sin(TAU * 2 * u + phase);
  return (
    <g transform={`translate(${x} ${y})`} stroke={c} strokeWidth={4} strokeLinecap="round" opacity={0.6 + 0.4 * k}>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * TAU;
        const r1 = r * 0.3 * k;
        const r2 = r * (i % 2 ? 0.75 : 1) * k;
        return <line key={i} x1={Math.cos(a) * r1} y1={Math.sin(a) * r1} x2={Math.cos(a) * r2} y2={Math.sin(a) * r2} />;
      })}
      <circle r={6} fill={c} stroke="none" />
    </g>
  );
};

// ---------- 1. NAVY ----------
const Navy: React.FC<P> = ({ u, c, soft }) => {
  const sway = (ph: number, amp: number) => amp * Math.sin(TAU * u + ph);
  const bars = [
    { x: 40, y: Y(1120), w: 520, ph: 0 },
    { x: 130, y: Y(1190), w: 380, ph: 1.5 },
    { x: W - 580, y: Y(1090), w: 560, ph: 3 },
    { x: W - 520, y: Y(1160), w: 400, ph: 4.4 },
  ];
  return (
    <>
      {bars.map((b, i) => (
        <rect key={i} x={b.x + 40 * Math.sin(TAU * u + b.ph)} y={b.y} width={b.w} height={34} rx={17} fill="#1A2748" />
      ))}
      <Lantern x={400} y={Y(620)} s={2.1} a={sway(0, 3)} c={c} />
      <Lantern x={760} y={Y(420)} s={1.4} a={sway(1.2, 4)} c={c} />
      <Lantern x={W - 760} y={Y(440)} s={1.4} a={sway(2.4, 4)} c={c} />
      <Lantern x={W - 400} y={Y(620)} s={2.1} a={sway(3.6, 3)} c={c} />
      <Cloud x={470} y={Y(1730)} s={1.5} u={u} phase={0.4} stroke={c} sw={7} />
      <Cloud x={W - 460} y={Y(1730)} s={1.5} flip u={u} phase={2.2} stroke={c} sw={7} tail />
      <Sparkle x={1000} y={Y(240)} r={30} fill={c} u={u} i={0} />
      <Sparkle x={3200} y={Y(240)} r={26} fill={c} u={u} i={1} />
      <Sparkle x={620} y={Y(880)} r={40} fill={c} u={u} i={2} />
      <Sparkle x={3460} y={Y(1520)} r={44} fill={c} u={u} i={3} />
      <Sparkle x={3640} y={Y(1080)} r={22} fill={soft} u={u} i={4} />
      <Sparkle x={240} y={Y(1480)} r={20} fill={soft} u={u} i={5} />
      <Dot x={3260} y={Y(880)} r={7} fill={c} u={u} i={0} />
      <Dot x={1500} y={Y(1900)} r={6} fill={soft} u={u} i={1} />
    </>
  );
};

// ---------- 2. KREM ----------
const Krem: React.FC<P> = ({ u, c, soft }) => (
  <>
    <defs>
      <pattern id="lat" width={130} height={130} patternUnits="userSpaceOnUse">
        <path d="M65,8 L122,65 L65,122 L8,65 Z M65,34 L96,65 L65,96 L34,65 Z M0,0 L130,130 M130,0 L0,130" fill="none" stroke={soft} strokeWidth={3} />
      </pattern>
      <radialGradient id="fadeC">
        <stop offset="0" stopColor="#fff" />
        <stop offset="1" stopColor="#000" />
      </radialGradient>
      <mask id="latMask">
        {[[0, 0], [W, 0], [0, H], [W, H]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={720} fill="url(#fadeC)" />
        ))}
      </mask>
    </defs>
    <rect width={W} height={H} fill="url(#lat)" mask="url(#latMask)" opacity={0.55} />
    <Cloud x={580} y={Y(520)} s={1.7} u={u} phase={0} fill={soft} swirl="#F3E4BD" sw={6} tail />
    <Cloud x={W - 600} y={Y(520)} s={1.7} flip u={u} phase={1.7} fill={soft} swirl="#F3E4BD" sw={6} tail />
    <Cloud x={620} y={Y(1740)} s={1.5} u={u} phase={3.2} fill={soft} swirl="#F3E4BD" sw={6} tail />
    <Cloud x={W - 520} y={Y(1700)} s={1.8} flip u={u} phase={4.6} fill={soft} swirl="#F3E4BD" sw={6} tail />
    <Sparkle x={520} y={Y(1140)} r={26} fill={soft} u={u} i={0} />
    <Sparkle x={3300} y={Y(1220)} r={30} fill={c} u={u} i={1} />
    <Sparkle x={2900} y={Y(300)} r={20} fill={soft} u={u} i={2} />
    <Sparkle x={1300} y={Y(1880)} r={20} fill={c} u={u} i={3} />
  </>
);

// ---------- 3. HIJAU ----------
const Seigaiha: React.FC<{ x: number; y: number; r: number; c: string; fill: string; flip?: boolean }> = ({ x, y, r, c, fill, flip }) => {
  const rows = [1, 2, 3];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} fill={fill} stroke={c} strokeWidth={4}>
      {rows.map((n, j) =>
        Array.from({ length: n }, (_, i) => {
          const cx = (i - (n - 1) / 2) * 2 * r;
          const cy = j * r * 0.55;
          return (
            <g key={`${j}-${i}`}>
              {[1, 0.75, 0.5, 0.25].map((k) => (
                <path key={k} d={`M${cx - r * k},${cy} A${r * k},${r * k} 0 0 1 ${cx + r * k},${cy} Z`} />
              ))}
            </g>
          );
        }),
      )}
    </g>
  );
};

const Hijau: React.FC<P> = ({ u, c, soft }) => {
  const fill = "#143C2C";
  const bob = (ph: number) => 10 * Math.sin(TAU * u + ph);
  return (
    <>
      <g opacity={0.7}>
        <Seigaiha x={480} y={300 + bob(0)} r={115} c={c} fill={fill} />
        <Seigaiha x={W - 480} y={300 + bob(1.5)} r={115} c={c} fill={fill} flip />
        <Seigaiha x={420} y={Y(1700) + bob(3)} r={125} c={c} fill={fill} />
        <Seigaiha x={W - 420} y={Y(1700) + bob(4.5)} r={125} c={c} fill={fill} flip />
      </g>
      <Burst x={400} y={Y(1040)} r={80} n={12} c={c} u={u} phase={0} />
      <Burst x={3430} y={Y(820)} r={70} n={12} c={c} u={u} phase={2} />
      <Sparkle x={3380} y={Y(1100)} r={26} fill={c} u={u} i={0} />
      <Sparkle x={560} y={Y(1300)} r={22} fill={soft} u={u} i={1} />
      <Dot x={1010} y={Y(380)} r={8} fill={c} u={u} i={0} />
      <Dot x={2900} y={Y(1700)} r={7} fill={soft} u={u} i={1} />
      <Dot x={2300} y={Y(250)} r={6} fill={c} u={u} i={2} />
    </>
  );
};

// ---------- 4. MARUN ----------
const Frame: React.FC<{ c: string; t: string }> = ({ c, t }) => (
  <g transform={t} fill="none" stroke={c} strokeWidth={6} strokeLinejoin="miter">
    <path d="M70,70 H330 V130 H130 V330 H70 Z" />
    <path d="M160,160 H270 V200 H200 V270 H160 Z" />
    <path d="M360,100 H1100" />
    <path d="M100,360 V1000" />
  </g>
);

const Marun: React.FC<P> = ({ u, c, soft }) => {
  const N = 72;
  return (
    <>
      <g stroke={c} strokeWidth={4} strokeLinecap="round" opacity={0.5}>
        {Array.from({ length: N }, (_, i) => {
          const a = (i / N) * TAU;
          const k = 0.8 + 0.2 * Math.sin(TAU * 2 * u + i * 0.8);
          const r1 = 900;
          const r2 = r1 + (i % 3 === 0 ? 330 : i % 3 === 1 ? 190 : 120) * k;
          return <line key={i} x1={CX + Math.cos(a) * r1} y1={CY + Math.sin(a) * r1 } x2={CX + Math.cos(a) * r2} y2={CY + Math.sin(a) * r2 } />;
        })}
      </g>
      <g opacity={0.9}>
        <Frame c={c} t="" />
        <Frame c={c} t={`translate(${W} 0) scale(-1 1)`} />
        <Frame c={c} t={`translate(0 ${H}) scale(1 -1)`} />
        <Frame c={c} t={`translate(${W} ${H}) scale(-1 -1)`} />
      </g>
      <Cloud x={620} y={Y(800)} s={1.6} u={u} phase={0.3} fill={c} swirl="#7E1F2B" sw={6} tail />
      <Cloud x={W - 560} y={Y(680)} s={1.8} flip u={u} phase={2.1} fill={c} swirl="#7E1F2B" sw={6} tail />
      <Cloud x={640} y={Y(1720)} s={1.1} u={u} phase={4} fill={c} swirl="#7E1F2B" sw={6} tail />
      <Burst x={2840} y={Y(400)} r={120} n={20} c={c} u={u} phase={0} />
      <Burst x={940} y={Y(470)} r={80} n={16} c={c} u={u} phase={2.2} />
      <Sparkle x={520} y={Y(380)} r={26} fill={c} u={u} i={0} />
      <Sparkle x={3340} y={Y(1480)} r={32} fill={c} u={u} i={1} />
      <Sparkle x={1200} y={Y(1800)} r={24} fill={soft} u={u} i={2} />
      <Sparkle x={3260} y={Y(1000)} r={22} fill={soft} u={u} i={3} />
      <Dot x={400} y={Y(1220)} r={9} fill={soft} u={u} i={0} />
      <Dot x={3560} y={Y(1300)} r={9} fill={soft} u={u} i={1} />
      <Dot x={2200} y={Y(300)} r={7} fill={soft} u={u} i={2} />
    </>
  );
};

export const Ornaments: React.FC<{ theme: LnyTheme }> = ({ theme }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;
  const p: P = { u, c: theme.accent, soft: theme.soft };
  const Set = { navy: Navy, krem: Krem, hijau: Hijau, marun: Marun }[theme.kind];
  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      <Set {...p} />
    </svg>
  );
};
