import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-heart2";
import { TAU, tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const SPLASH = [
  { el: parts.splash1, cx: 899, cy: 329, ph: 0.0 },
  { el: parts.splash2, cx: 966, cy: 408, ph: 1.4 },
];

/**
 * Dua hati (8 detik, loop mulus): hati merah dan hati pink berdetak bergantian (denyut
 * berselang) sambil melayang naik-turun berlawanan arah dan berputar kecil, kilau pada hati
 * merah berkedip, dua percikan memancar keluar lalu kembali.
 */
export const VALHeart2: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const beatA = 0.5 + 0.5 * Math.sin(TAU * 4 * u);
  const beatB = 0.5 + 0.5 * Math.sin(TAU * 4 * u + Math.PI);
  const pa = 1 + 0.06 * Math.pow(beatA, 4);
  const pb = 1 + 0.08 * Math.pow(beatB, 4);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(430, 600, { ty: 12 * wave(u, 2, 0.3), rotate: 3 * wave(u, 2, 0.9), sx: pa, sy: pa })}>
          {parts.hatiMerah}
        </g>
        <g transform={tf(740, 720, { ty: -12 * wave(u, 2, 0.3), rotate: -4 * wave(u, 2, 0.9), sx: pb, sy: pb })}>
          {parts.hatiPink}
        </g>
        {SPLASH.map((s, i) => {
          const k = 0.5 + 0.5 * Math.sin(TAU * 4 * u + s.ph);
          const dx = s.cx - 760;
          const dy = s.cy - 600;
          const len = Math.hypot(dx, dy) || 1;
          return (
            <g
              key={i}
              opacity={0.45 + 0.55 * k}
              transform={tf(s.cx, s.cy, {
                tx: (dx / len) * 26 * k,
                ty: (dy / len) * 26 * k,
                sx: 0.8 + 0.3 * k,
                sy: 0.8 + 0.3 * k,
              })}
            >
              {s.el}
            </g>
          );
        })}
      </g>
    </Stage>
  );
};
