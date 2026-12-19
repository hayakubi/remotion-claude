import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-mawar";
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
 * Setangkai mawar (8 detik, loop mulus): seluruh tangkai meliuk pelan dari pangkalnya,
 * kelopak bunga bernapas dan bergoyang, kedua daun mengepak bergantian, tiga kilau bintang
 * berkedip di sekitar bunga.
 */
export const VALMawar: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 3 * wave(u, 1, 0.3) + 0.8 * wave(u, 2, 1.0);
  const bloom = 1 + 0.035 * wave(u, 2, 0.6);
  const head = 3 * wave(u, 2, 1.4);
  const leafR = 7 * wave(u, 2, 0.5);
  const leafL = -7 * wave(u, 2, 1.3);
  const k = (ph: number) => Math.pow(0.5 + 0.5 * Math.sin(TAU * 2 * u + ph), 3);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(456, 985, { rotate: sway })}>
          <g transform={tf(450, 795, { rotate: leafR })}>{parts.daunR}</g>
          <g transform={tf(450, 735, { rotate: leafL })}>{parts.daunL}</g>
          {parts.tangkai}
          {parts.daunUjungTangkai}
          <g transform={tf(567, 500, { rotate: head, sx: bloom, sy: bloom })}>{parts.kelopakMawar}</g>
        </g>
        <Twinkle x={230} y={170} k={k(0)} />
        <Twinkle x={900} y={230} k={k(2.1)} size={0.8} />
        <Twinkle x={640} y={60} k={k(4.2)} size={0.7} />
      </g>
    </Stage>
  );
};
