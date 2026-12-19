import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-penguin";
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
 * Penguin memeluk hati (8 detik, loop mulus): berjalan oleng (waddle) kiri-kanan dengan
 * sedikit lompatan, kaki bergantian terangkat, sayap mengepak, hati dalam pelukan berdenyut,
 * hati kecil melayang.
 */
export const VALPenguin: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const s = Math.sin(TAU * u);
  const rock = 5 * s;
  const lift = 14 * bounce(u, 2);
  const legL = -12 * Math.max(0, s);
  const legR = -12 * Math.max(0, -s);
  const flapL = 8 * wave(u, 2, 0.2);
  const flapR = -8 * wave(u, 2, 0.2);
  const beat = 0.5 + 0.5 * Math.sin(TAU * 4 * u);
  const hb = 1 + 0.035 * Math.pow(beat, 3);
  const hv = {
    ty: -16 * wave(u, 1, 0.5),
    rotate: 12 * wave(u, 1, 1.6),
    sx: 1 + 0.12 * wave(u, 2, 1.0),
    sy: 1 + 0.12 * wave(u, 2, 1.0),
  };

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(480, 1010, { ty: -lift, rotate: rock })}>
          {parts.headBody}
          <g transform={tf(475, 700, { sx: hb, sy: hb })}>{parts.heartHug}</g>
          <g transform={tf(259, 933, { ty: legL })}>{parts.legL}</g>
          <g transform={tf(580, 964, { ty: legR })}>{parts.legR}</g>
          {parts.face}
          <g transform={tf(300, 540, { rotate: flapL })}>{parts.handL}</g>
          <g transform={tf(620, 580, { rotate: flapR })}>{parts.handR}</g>
        </g>
        <g transform={tf(916, 245, hv)}>{parts.heartOrnament}</g>
      </g>
    </Stage>
  );
};
