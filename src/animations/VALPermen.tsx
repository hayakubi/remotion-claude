import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-permen";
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
 * Dua permen lolipop hati (8 detik, loop mulus): kedua lolipop berayun berlawanan arah dari
 * ikatan pita, kepala permen berdenyut bergantian, pita berkibar, kilau bintang berkedip.
 */
export const VALPermen: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const swing = 5 * wave(u, 2, 0.2);
  const pa = 1 + 0.05 * Math.pow(0.5 + 0.5 * Math.sin(TAU * 4 * u), 3);
  const pb = 1 + 0.05 * Math.pow(0.5 + 0.5 * Math.sin(TAU * 4 * u + Math.PI), 3);
  const bow = 6 * wave(u, 2, 1.0);
  const bz = 1 + 0.05 * wave(u, 4, 0.5);
  const k = (ph: number) => Math.pow(0.5 + 0.5 * Math.sin(TAU * 2 * u + ph), 3);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(535, 731, { rotate: swing })}>
          {parts.batangPermenPink}
          <g transform={tf(353, 330, { sx: pa, sy: pa })}>{parts.permenPink}</g>
        </g>
        <g transform={tf(535, 731, { rotate: -swing })}>
          {parts.batangPermenMerah}
          <g transform={tf(745, 351, { sx: pb, sy: pb })}>{parts.permenMerah}</g>
        </g>
        <g transform={tf(535, 731, { rotate: bow })}>{parts.pitaR}</g>
        <g transform={tf(535, 731, { rotate: -bow })}>{parts.pitaL}</g>
        <g transform={tf(535, 731, { sx: bz, sy: bz })}>{parts.ikatan}</g>
        <Twinkle x={110} y={50} k={k(0)} size={0.8} />
        <Twinkle x={640} y={40} k={k(2.1)} size={0.7} />
        <Twinkle x={950} y={90} k={k(4.2)} size={0.8} />
      </g>
    </Stage>
  );
};
