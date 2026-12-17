import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, kids, parts } from "../svg/01-LNY-perahuemas";
import { TAU, tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const SPARKS = [
  { cx: 370, cy: 252 },
  { cx: 576, cy: 212 },
  { cx: 762, cy: 300 },
];

/**
 * Perahu emas / yuanbao (8 detik, loop mulus): melompat 2 kali per loop dengan squash &
 * stretch seperti ingot yang berat, gumpalan emas di tengah berdenyut, kilau di sisi kiri
 * berkedip, dan tiga percikan cahaya memancar keluar lalu kembali bergantian.
 */
export const LNYPerahuemas: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 2);
  const sq = Math.pow(1 - b, 4);
  const lift = 44 * b;
  const sx = 1 + 0.07 * sq - 0.02 * b;
  const sy = 1 - 0.1 * sq + 0.04 * b;
  const rock = 2.4 * wave(u, 2, 0.5);
  const nugget = 1 + 0.025 * wave(u, 4, 0.3);
  const shine = 0.2 + 0.4 * (0.5 + 0.5 * wave(u, 2, 0.8));
  const sparkles = Array.isArray(kids.sparks) ? kids.sparks : [parts.sparks];

  return (
    <Stage background={background}>
      {defs}
      <defs>
        <radialGradient id="emas-shine">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 941, { ty: -lift, rotate: rock, sx, sy })}>
          {parts.bodyEmas}
          <g transform={tf(535, 500, { sx: nugget, sy: nugget })}>{parts.buletanEmas}</g>
          <circle cx={455} cy={438} r={55} fill="url(#emas-shine)" opacity={shine} />
        </g>
        {sparkles.map((s, i) => {
          const c = SPARKS[i] ?? SPARKS[0];
          const k = 0.5 + 0.5 * Math.sin(TAU * 2 * u + i * 2.1);
          const dx = c.cx - 540;
          const dy = c.cy - 480;
          const len = Math.hypot(dx, dy) || 1;
          const out = 26 * k;
          return (
            <g
              key={i}
              opacity={0.55 + 0.45 * k}
              transform={tf(c.cx, c.cy, {
                tx: (dx / len) * out,
                ty: (dy / len) * out - lift * 0.5,
                sx: 0.8 + 0.3 * k,
                sy: 0.8 + 0.3 * k,
                rotate: 8 * Math.sin(TAU * u + i),
              })}
            >
              {s}
            </g>
          );
        })}
      </g>
    </Stage>
  );
};
