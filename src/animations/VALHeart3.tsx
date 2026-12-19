import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-heart3";
import { TAU, tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const SPLASH = [
  { el: parts.splash1, cx: 692, cy: 233, ph: 0.0 },
  { el: parts.splash2, cx: 785, cy: 280, ph: 0.9 },
  { el: parts.splash3, cx: 838, cy: 377, ph: 1.8 },
];

/**
 * Dua hati berkait (8 detik, loop mulus): hati merah dan hati pink berdetak bergantian
 * sambil bergoyang berlawanan arah (efek saling menarik), tiga percikan memancar keluar
 * lalu kembali sambil memudar.
 */
export const VALHeart3: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const beatA = 0.5 + 0.5 * Math.sin(TAU * 4 * u);
  const beatB = 0.5 + 0.5 * Math.sin(TAU * 4 * u + Math.PI);
  const pa = 1 + 0.06 * Math.pow(beatA, 4);
  const pb = 1 + 0.07 * Math.pow(beatB, 4);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(351, 620, { ty: 10 * wave(u, 2, 0.3), rotate: 4 * wave(u, 2, 0.9), sx: pa, sy: pa })}>
          {parts.hatiMerah}
        </g>
        <g transform={tf(759, 690, { ty: -10 * wave(u, 2, 0.3), rotate: -4 * wave(u, 2, 0.9), sx: pb, sy: pb })}>
          {parts.hatiPink}
        </g>
        {SPLASH.map((s, i) => {
          const k = 0.5 + 0.5 * Math.sin(TAU * 4 * u + s.ph);
          const dx = s.cx - 640;
          const dy = s.cy - 450;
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
