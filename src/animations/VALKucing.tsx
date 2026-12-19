import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-kucing";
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
 * Kucing memeluk hati (8 detik, loop mulus): melompat kecil 2x dengan squash & stretch,
 * kepala miring, kumis bergerak-gerak bergantian, hati dalam pelukan berdenyut (tangan ikut),
 * hati kecil melayang di samping.
 */
export const VALKucing: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 2);
  const sq = Math.pow(1 - b, 4);
  const lift = 30 * b;
  const sx = 1 + 0.045 * sq - 0.015 * b;
  const sy = 1 - 0.065 * sq + 0.03 * b;
  const head = 4 * wave(u, 1, 0.4) + 1.2 * wave(u, 2, 1.0);
  const beat = 0.5 + 0.5 * Math.sin(TAU * 4 * u);
  const hb = 1 + 0.035 * Math.pow(beat, 3);
  const tw = (ph: number, a = 7) => a * wave(u, 4, ph);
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
        <g transform={tf(470, 1000, { ty: -lift, sx, sy })}>
          {parts.body}
          <g transform={tf(454, 720, { rotate: head })}>
            {parts.head}
            {parts.face}
            <g transform={tf(740, 485, { rotate: tw(0) })}>{parts.kumisRT}</g>
            <g transform={tf(735, 550, { rotate: tw(0.8) })}>{parts.kumisRB}</g>
            <g transform={tf(165, 513, { rotate: -tw(0.4) })}>{parts.kumisLT}</g>
            <g transform={tf(172, 580, { rotate: -tw(1.2) })}>{parts.kumisLB}</g>
          </g>
          <g transform={tf(483, 800, { sx: hb, sy: hb })}>
            {parts.heartHug}
            {parts.handL}
            {parts.handR}
          </g>
        </g>
        <g transform={tf(933, 439, hv)}>{parts.heartOrnament}</g>
      </g>
    </Stage>
  );
};
