import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/01-LNY-kambing3";
import { tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Kepala kambing polos (8 detik, loop mulus): menggeleng riang sambil memantul 4 kali per
 * loop. Kepala miring lebar dengan squash & stretch, telinga mengepak keras dan bergantian,
 * tanduk dan jambul tertinggal, mata tersenyum terangkat, pipi merona berdenyut, hidung
 * mengendus dan mulut mengunyah.
 */
export const LNYKambing3: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 4);
  const sq = Math.pow(1 - b, 4);
  const lift = 28 * b;
  const sx = 1 + 0.04 * sq - 0.015 * b;
  const sy = 1 - 0.06 * sq + 0.035 * b;
  const tilt = 7 * wave(u, 2, 0.3) + 1.5 * wave(u, 4, 1.0);

  const earR = -14 * wave(u, 4, -1.0) + 4 * wave(u, 2, 0.3);
  const earL = 14 * wave(u, 4, -1.0 + 1.1) - 4 * wave(u, 2, 0.3);
  const hornR = 3 * wave(u, 4, -1.7);
  const hornL = -3 * wave(u, 4, -1.7);
  const fluff = 5 * wave(u, 4, -0.8);
  const eyes = -6 * b;
  const blush = 1 + 0.1 * (0.5 + 0.5 * wave(u, 4, 0.8));
  const nose = 1 + 0.07 * (0.5 + 0.5 * wave(u, 8, 0.3));
  const chew = 1 + 0.8 * (0.5 + 0.5 * wave(u, 4, -0.5));

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 880, { ty: -lift, sx, sy })}>
          <g transform={tf(535, 870, { rotate: tilt })}>
            <g transform={tf(715, 450, { rotate: earR })}>{parts.telingaKanan}</g>
            <g transform={tf(370, 455, { rotate: earL })}>{parts.telingaKiri}</g>
            <g transform={tf(640, 410, { rotate: hornR })}>{parts.tandukKanan}</g>
            <g transform={tf(480, 425, { rotate: hornL })}>{parts.tandukKiri}</g>
            {parts.baseKepala}
            <g transform={`translate(0 ${eyes})`}>
              {nested.mata}
              {nested.mata2}
            </g>
            <g transform={tf(333, 695, { sx: blush, sy: blush })}>{nested.blush}</g>
            <g transform={tf(741, 682, { sx: blush, sy: blush })}>{nested.blush2}</g>
            <g transform={tf(537, 748, { sy: chew })}>{nested.mulut}</g>
            <g transform={tf(539, 720, { sx: nose, sy: nose })}>
              {nested.pinkHidung}
              {nested.hidung}
            </g>
            <g transform={`translate(0 ${fluff})`}>{parts.buluJidat}</g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
