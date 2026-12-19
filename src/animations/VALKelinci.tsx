import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-kelinci";
import { TAU, tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Kelinci memeluk hati (8 detik, loop mulus): melompat kecil 2 kali per loop dengan
 * squash & stretch, kepala menggeleng, kedua telinga mengepak bergantian, ekor mengibas,
 * hati dalam pelukan berdenyut (tangan ikut), dua hati kecil melayang sambil berputar.
 */
export const VALKelinci: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 2);
  const sq = Math.pow(1 - b, 4);
  const lift = 30 * b;
  const sx = 1 + 0.045 * sq - 0.015 * b;
  const sy = 1 - 0.065 * sq + 0.03 * b;

  const head = 4.5 * wave(u, 1, 0.3) + 1.2 * wave(u, 2, 1.1);
  const earL = -10 * wave(u, 2, -1.0);
  const earR = 10 * wave(u, 2, -1.0 + 0.9);
  const tail = 12 * wave(u, 4, 0);
  const beat = 0.5 + 0.5 * Math.sin(TAU * 4 * u);
  const hb = 1 + 0.035 * Math.pow(beat, 3);

  const hr = (ph: number) => ({
    ty: -16 * wave(u, 1, ph),
    rotate: 12 * wave(u, 1, ph + 1.1),
    sx: 1 + 0.12 * wave(u, 2, ph + 0.5),
    sy: 1 + 0.12 * wave(u, 2, ph + 0.5),
  });

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(460, 1020, { ty: -lift, sx, sy })}>
          <g transform={tf(470, 690, { rotate: head })}>
            <g transform={tf(470, 345, { rotate: earL })}>{parts.earL}</g>
            <g transform={tf(620, 400, { rotate: earR })}>{parts.earR}</g>
            {parts.head}
            {parts.face}
          </g>
          <g transform={tf(700, 910, { rotate: tail })}>{parts.tail}</g>
          {parts.body}
          {parts.legR}
          {parts.legL}
          <g transform={tf(420, 810, { sx: hb, sy: hb })}>
            {parts.heartHug}
            {parts.handL}
            {parts.handR}
          </g>
        </g>
        <g transform={tf(874, 584, hr(0.4))}>{parts.heartB}</g>
        <g transform={tf(823, 416, hr(2.6))}>{parts.heartT}</g>
      </g>
    </Stage>
  );
};
