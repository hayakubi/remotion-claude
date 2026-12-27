import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/04-ied-bulan";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const STARS = [
  { el: parts.bintang1, cx: 739, cy: 258, ph: 0.0 },
  { el: parts.bintang2, cx: 863, cy: 446, ph: 2.1 },
  { el: parts.bintang3, cx: 659, cy: 523, ph: 4.2 },
];

/**
 * Bulan sabit dan tiga bintang (8 detik, loop mulus): bulan melayang pelan sambil
 * mengayun dari pusatnya, ketiga bintang berkedip bergantian (membesar, berputar, memudar)
 * dan ikut bergeser berlawanan arah dengan bulan.
 */
export const IEDBulan: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 16 * wave(u, 2, 0.3);
  const rock = 3.2 * wave(u, 2, 0.9) + 0.8 * wave(u, 4, 0.2);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(563, 560, { ty: hover, rotate: rock })}>{parts.bulan}</g>
        {STARS.map((s, i) => {
          const k = 0.5 + 0.5 * wave(u, 2, s.ph);
          const sc = 0.85 + 0.3 * k;
          return (
            <g
              key={i}
              opacity={0.75 + 0.25 * k}
              transform={tf(s.cx, s.cy, {
                ty: -0.6 * hover + 8 * wave(u, 2, s.ph + 1.4),
                tx: 6 * wave(u, 2, s.ph + 0.4),
                rotate: 14 * wave(u, 2, s.ph + 1.0),
                sx: sc,
                sy: sc,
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
