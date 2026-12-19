import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-surat2";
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
 * Surat dengan hati melayang (8 detik, loop mulus): amplop melompat 2x dengan squash &
 * stretch, hati di amplop berdenyut, dua hati melayang naik-turun sambil berputar dan
 * berdenyut, kilau bintang berkedip.
 */
export const VALSurat2: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 2);
  const sq = Math.pow(1 - b, 4);
  const lift = 26 * b;
  const sx = 1 + 0.04 * sq - 0.012 * b;
  const sy = 1 - 0.06 * sq + 0.025 * b;
  const beat = Math.pow(0.5 + 0.5 * Math.sin(TAU * 4 * u), 3);
  const fl = (ph: number, a: number) => ({
    ty: -a * wave(u, 1, ph),
    rotate: 12 * wave(u, 1, ph + 1.1),
    sx: 1 + 0.12 * wave(u, 2, ph + 0.5),
    sy: 1 + 0.12 * wave(u, 2, ph + 0.5),
  });
  const k = (ph: number) => Math.pow(0.5 + 0.5 * Math.sin(TAU * 2 * u + ph), 3);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(538, 1000, { ty: -lift, sx, sy })}>
          {parts.letter}
          <g transform={tf(535, 677, { sx: 1 + 0.08 * beat, sy: 1 + 0.08 * beat })}>{parts.letterHeart}</g>
        </g>
        <g transform={tf(551, 218, fl(0.3, 22))}>{parts.heartBig}</g>
        <g transform={tf(781, 288, fl(2.4, 18))}>{parts.heartSmall}</g>
        <Twinkle x={180} y={200} k={k(0)} />
        <Twinkle x={940} y={480} k={k(2.1)} size={0.8} />
        <Twinkle x={330} y={110} k={k(4.2)} size={0.7} />
      </g>
    </Stage>
  );
};
