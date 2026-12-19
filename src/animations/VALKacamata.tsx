import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-kacamata";
import { TAU, tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const SPLASH = [
  { el: parts.splash3, cx: 718, cy: 293, ph: 0.0 },
  { el: parts.splash2, cx: 827, cy: 285, ph: 1.2 },
  { el: parts.splash1, cx: 914, cy: 329, ph: 2.4 },
];
const STAR = "M0,-34 C4,-10 10,-4 34,0 C10,4 4,10 0,34 C-4,10 -10,4 -34,0 C-10,-4 -4,-10 0,-34Z";

/**
 * Kacamata hati (8 detik, loop mulus): kacamata melompat 2 kali per loop dengan squash &
 * stretch dan miring bergantian, kilau bintang berkedip di kedua lensa dengan fase berbeda,
 * tiga percikan memancar keluar lalu kembali.
 */
export const VALKacamata: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 2);
  const sq = Math.pow(1 - b, 4);
  const lift = 36 * b;
  const sx = 1 + 0.05 * sq - 0.015 * b;
  const sy = 1 - 0.075 * sq + 0.03 * b;
  const tilt = 5 * wave(u, 2, 0.5) + 1.2 * wave(u, 4, 1.0);

  const glint = (ph: number) => Math.pow(0.5 + 0.5 * Math.sin(TAU * 2 * u + ph), 3);
  const gR = glint(0.4);
  const gL = glint(0.4 + Math.PI);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 860, { ty: -lift, rotate: tilt, sx, sy })}>
          {parts.penghubung}
          {parts.frameR}
          {parts.kacaR}
          {parts.frameL}
          {parts.kacaL}
          <path d={STAR} fill="#FFFFFF" opacity={0.85 * gR} transform={`translate(700 590) rotate(${45 * gR}) scale(${0.4 + 0.8 * gR})`} />
          <path d={STAR} fill="#FFFFFF" opacity={0.85 * gL} transform={`translate(250 555) rotate(${45 * gL}) scale(${0.4 + 0.8 * gL})`} />
          {SPLASH.map((s, i) => {
            const k = 0.5 + 0.5 * Math.sin(TAU * 4 * u + s.ph);
            const dx = s.cx - 790;
            const dy = s.cy - 420;
            const len = Math.hypot(dx, dy) || 1;
            return (
              <g
                key={i}
                opacity={0.45 + 0.55 * k}
                transform={tf(s.cx, s.cy, {
                  tx: (dx / len) * 28 * k,
                  ty: (dy / len) * 28 * k,
                  sx: 0.8 + 0.3 * k,
                  sy: 0.8 + 0.3 * k,
                })}
              >
                {s.el}
              </g>
            );
          })}
        </g>
      </g>
    </Stage>
  );
};
