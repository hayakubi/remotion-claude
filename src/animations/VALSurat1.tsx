import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-surat1";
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
 * Surat cinta (8 detik, loop mulus): amplop melayang naik-turun sambil miring pelan,
 * stempel hati besar berdenyut, hati kecil berdenyut bergantian dan melompat,
 * kilau bintang berkedip.
 */
export const VALSurat1: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 20 * wave(u, 2, 0.3);
  const tilt = 3 * wave(u, 1, 0.8);
  const beatA = Math.pow(0.5 + 0.5 * Math.sin(TAU * 4 * u), 3);
  const beatB = Math.pow(0.5 + 0.5 * Math.sin(TAU * 4 * u + Math.PI), 3);
  const k = (ph: number) => Math.pow(0.5 + 0.5 * Math.sin(TAU * 2 * u + ph), 3);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(562, 538, { ty: hover, rotate: tilt })}>
          {parts.letter}
          <g transform={tf(565, 571, { sx: 1 + 0.08 * beatA, sy: 1 + 0.08 * beatA })}>{parts.heartBig}</g>
          <g transform={tf(838, 654, { ty: -8 * bounce(u, 4, 0.5), sx: 1 + 0.14 * beatB, sy: 1 + 0.14 * beatB, rotate: 6 * wave(u, 2, 0.5) })}>
            {parts.heartSmall}
          </g>
        </g>
        <Twinkle x={150} y={110} k={k(0)} />
        <Twinkle x={950} y={100} k={k(2.1)} size={0.8} />
        <Twinkle x={920} y={960} k={k(4.2)} size={0.7} />
      </g>
    </Stage>
  );
};
