import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-mawar2";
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
 * Buket mawar (8 detik, loop mulus): buket berayun pelan dari bawah, keempat mawar
 * bernapas bergantian, daun mengepak, pita dan talinya berayun dari ikatan, kilau bintang
 * berkedip di sekitar buket.
 */
export const VALMawar2: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 2.5 * wave(u, 1, 0.2) + 0.6 * wave(u, 2, 1.0);
  const rose = (cx: number, cy: number, ph: number) =>
    tf(cx, cy, {
      rotate: 2.2 * wave(u, 2, ph + 1),
      sx: 1 + 0.03 * wave(u, 2, ph),
      sy: 1 + 0.03 * wave(u, 2, ph),
    });
  const leaf = (cx: number, cy: number, ph: number, a = 5) => tf(cx, cy, { rotate: a * wave(u, 2, ph) });
  const bow = 7 * wave(u, 2, 0.4);
  const tail = 5 * wave(u, 2, 1.3);
  const k = (ph: number) => Math.pow(0.5 + 0.5 * Math.sin(TAU * 2 * u + ph), 3);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(409, 1000, { rotate: sway })}>
          {parts.wrapBelakang}
          <g transform={leaf(700, 500, 0.3)}>{parts.daun4}</g>
          <g transform={leaf(690, 570, 1.1)}>{parts.daun3}</g>
          <g transform={leaf(480, 550, 2.0)}>{parts.daun2}</g>
          <g transform={leaf(370, 350, 2.8)}>{parts.daun1}</g>
          <g transform={rose(693, 264, 0.0)}>{parts.mawarLr}</g>
          <g transform={rose(436, 212, 1.5)}>{parts.mawarLb}</g>
          <g transform={rose(351, 380, 3.0)}>{parts.mawarLf}</g>
          <g transform={rose(588, 417, 4.5)}>{parts.mawarRf}</g>
          {parts.wrapBawah}
          {parts.wrapDepan}
          <g transform={tf(440, 763, { rotate: tail })}>{parts.taliR}</g>
          <g transform={tf(440, 763, { rotate: bow })}>{parts.pitaR}</g>
          <g transform={tf(440, 763, { rotate: -tail })}>{parts.taliL}</g>
          <g transform={tf(440, 763, { rotate: -bow })}>{parts.pitaL}</g>
          {parts.ikatan}
        </g>
        <Twinkle x={110} y={120} k={k(0)} />
        <Twinkle x={960} y={110} k={k(2.1)} size={0.8} />
        <Twinkle x={560} y={60} k={k(4.2)} size={0.7} />
      </g>
    </Stage>
  );
};
