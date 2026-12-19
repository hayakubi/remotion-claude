import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-heart1";
import { TAU, tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const SPLASH = [
  { el: parts.splash1, cx: 713, cy: 168, ph: 0.0 },
  { el: parts.splash2, cx: 849, cy: 210, ph: 0.9 },
  { el: parts.splash3, cx: 945, cy: 342, ph: 1.8 },
];

/**
 * Hati besar (8 detik, loop mulus): berdetak dua kali tiap putaran (denyut ganda seperti
 * jantung) sambil bergoyang sedikit, kilau di sudut kiri atas berkedip dan bergeser, tiga
 * percikan memancar keluar lalu kembali bergantian sambil memudar.
 */
export const VALHeart1: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const beat = 0.5 + 0.5 * Math.sin(TAU * 4 * u);
  const beat2 = 0.5 + 0.5 * Math.sin(TAU * 4 * u + 0.9);
  const pulse = 1 + 0.06 * Math.pow(beat, 4) + 0.025 * Math.pow(beat2, 4);
  const rock = 3 * wave(u, 2, 0.4);
  const shine = 0.55 + 0.45 * (0.5 + 0.5 * wave(u, 2, 0.8));

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(500, 960, { rotate: rock, sx: pulse, sy: pulse })}>
          {parts.heart}
          <g opacity={shine} transform={tf(217, 370, { tx: 6 * wave(u, 2, 0.8), ty: 4 * wave(u, 2, 0.8) })}>
            {parts.highlight}
          </g>
        </g>
        {SPLASH.map((s, i) => {
          const k = 0.5 + 0.5 * Math.sin(TAU * 4 * u + s.ph);
          const dx = s.cx - 600;
          const dy = s.cy - 450;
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
    </Stage>
  );
};
