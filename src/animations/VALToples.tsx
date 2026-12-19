import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-toples";
import { TAU, tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const STAR = "M0,-34 C4,-10 10,-4 34,0 C10,4 4,10 0,34 C-4,10 -10,4 -34,0 C-10,-4 -4,-10 0,-34Z";
const Twinkle: React.FC<{ x: number; y: number; k: number; size?: number; fill?: string }> = ({ x, y, k, size = 1, fill = "#FFFFFF" }) => (
  <path d={STAR} fill={fill} opacity={0.9 * k} transform={`translate(${x} ${y}) rotate(${45 * k}) scale(${size * (0.3 + 0.9 * k)})`} />
);
void bounce; void wave; void TAU; void tf; void Twinkle;

/**
 * Toples hati (8 detik, loop mulus): toples bergoyang pelan, tutup merah melompat 2x,
 * kelima hati di dalam naik-turun dan berputar bergantian, pita berayun dari ikatan,
 * kilau bintang berkedip.
 */
export const VALToples: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const rock = 2.2 * wave(u, 1, 0.5);
  const lid = 18 * bounce(u, 2, 0.5);
  const lidRot = 2.5 * wave(u, 2, 0.2);
  const heart = (cx: number, cy: number, ph: number) =>
    tf(cx, cy, {
      ty: -10 * wave(u, 2, ph),
      rotate: 7 * wave(u, 2, ph + 1.2),
      sx: 1 + 0.05 * wave(u, 4, ph),
      sy: 1 + 0.05 * wave(u, 4, ph),
    });
  const bow = 6 * wave(u, 2, 0.9);
  const tail = 5 * wave(u, 2, 2.0);
  const k = (ph: number) => Math.pow(0.5 + 0.5 * Math.sin(TAU * 2 * u + ph), 3);
  const B = { x: 688, y: 361 };

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(515, 980, { rotate: rock })}>
          {parts.bodyToples}
          {parts.lubangToples}
          <g transform={tf(503, 370, { ty: -lid, rotate: lidRot })}>{parts.tutupMerah}</g>
          <g transform={heart(370, 644, 0.0)}>{parts.hati5}</g>
          <g transform={heart(596, 634, 1.3)}>{parts.hati4}</g>
          <g transform={heart(328, 813, 2.6)}>{parts.hati3}</g>
          <g transform={heart(534, 793, 3.9)}>{parts.hati2}</g>
          <g transform={heart(711, 791, 5.2)}>{parts.hati1}</g>
          <g transform={tf(B.x, B.y, { rotate: tail })}>{parts.taliL}</g>
          <g transform={tf(B.x, B.y, { rotate: -tail })}>{parts.taliR}</g>
          <g transform={tf(B.x, B.y, { rotate: bow })}>{parts.pitaR}</g>
          <g transform={tf(B.x, B.y, { rotate: -bow })}>{parts.pitaL}</g>
          {parts.ikatan}
        </g>
        <Twinkle x={110} y={200} k={k(0)} />
        <Twinkle x={960} y={640} k={k(2.1)} size={0.8} />
        <Twinkle x={90} y={720} k={k(4.2)} size={0.7} />
      </g>
    </Stage>
  );
};
