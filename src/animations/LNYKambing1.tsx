import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/01-LNY-kambing1";
import { tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Kambing (kepala, 8 detik, loop mulus): melompat riang 4 kali per loop dengan squash &
 * stretch, kepala menoleh miring, telinga dan tanduk mengayun dengan jeda, topi bergoyang,
 * lonceng berayun, mata tersenyum terangkat, pipi merona berdenyut, dan hidung bergerak.
 */
export const LNYKambing1: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 4);
  const sq = Math.pow(1 - b, 4);
  const lift = 36 * b;
  const sx = 1 + 0.035 * sq - 0.014 * b;
  const sy = 1 - 0.05 * sq + 0.03 * b;
  const tilt = 4.5 * wave(u, 2, 0.4) + 1.2 * wave(u, 4, 1.0);

  const earR = -9 * wave(u, 4, -1.0) + 3 * wave(u, 2, 0.2);
  const earL = 9 * wave(u, 4, -1.0 + 0.6) - 3 * wave(u, 2, 0.2);
  const hornR = 2.5 * wave(u, 4, -1.6);
  const hornL = -2.5 * wave(u, 4, -1.6);
  const hat = 6 * wave(u, 4, -1.3) + 2 * wave(u, 2, 0.8);
  const bell = 11 * wave(u, 4, -1.9) + 3 * wave(u, 2, 0.5);
  const scarf = 1.5 * wave(u, 4, -1.5);
  const fluff = 4 * wave(u, 4, -0.7);
  const brow = -7 * b;
  const blushPulse = 1 + 0.09 * (0.5 + 0.5 * wave(u, 4, 0.8));
  const nose = 1 + 0.06 * (0.5 + 0.5 * wave(u, 8, 0.3));
  const chew = 1 + 0.7 * (0.5 + 0.5 * wave(u, 4, -0.5));

  const head = tf(555, 790, { rotate: tilt });

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 1020, { ty: -lift, sx, sy })}>
          <g transform={head}>
            <g transform={tf(740, 390, { rotate: earR })}>{parts.telingaKanan}</g>
            <g transform={tf(345, 430, { rotate: earL })}>{parts.telingaKiri}</g>
            <g transform={tf(700, 300, { rotate: hornR })}>{parts.tandukKanan}</g>
            <g transform={tf(390, 340, { rotate: hornL })}>{parts.tandukKiri}</g>
            <g transform={tf(546, 325, { rotate: hat })}>{parts.topi}</g>
          </g>
          <g transform={tf(556, 740, { rotate: scarf })}>{parts.scarf}</g>
          <g transform={tf(564, 800, { rotate: bell })}>{parts.kalung}</g>
          <g transform={head}>
            {parts.baseKepala}
            <g transform={`translate(0 ${fluff})`}>{parts.buluJidat}</g>
            <g transform={`translate(0 ${brow})`}>
              {nested.mata}
              {nested.mata2}
            </g>
            <g transform={tf(372, 628, { sx: blushPulse, sy: blushPulse })}>{nested.blush}</g>
            <g transform={tf(741, 604, { sx: blushPulse, sy: blushPulse })}>{nested.blush2}</g>
            <g transform={tf(560, 600, { sx: nose, sy: nose })}>
              {nested.hidungPink}
              {nested.hidung}
            </g>
            <g transform={tf(557, 665, { sy: chew })}>{nested.mulut}</g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
