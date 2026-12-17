import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/01-LNY-vasbunga";
import { tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const FLOWERS = [
  { el: nested.bunga6, cx: 580, cy: 145 },
  { el: nested.bunga5, cx: 774, cy: 319 },
  { el: nested.bunga4, cx: 784, cy: 575 },
  { el: nested.bunga3, cx: 305, cy: 549 },
  { el: nested.bunga2, cx: 392, cy: 281 },
  { el: nested.bunga1, cx: 220, cy: 338 },
];
const BUDS = [
  { el: nested.buletan6, cx: 876, cy: 243 },
  { el: nested.buletan5, cx: 878, cy: 483 },
  { el: nested.buletan4, cx: 970, cy: 498 },
  { el: nested.buletan3, cx: 410, cy: 465 },
  { el: nested.buletan2, cx: 111, cy: 479 },
  { el: nested.buletan1, cx: 263, cy: 174 },
];

/**
 * Pot bunga plum (8 detik, loop mulus): pot memantul pelan dengan squash & stretch, pohon
 * mengayun dari pangkal (makin ke ujung makin besar, dengan jeda) dan tiap bunga berputar
 * kecil serta berdenyut dalam fase berbeda, kuncup membesar-mengecil bergantian.
 */
export const LNYVasbunga: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 2);
  const sq = Math.pow(1 - b, 4);
  const lift = 22 * b;
  const sx = 1 + 0.03 * sq - 0.01 * b;
  const sy = 1 - 0.05 * sq + 0.02 * b;
  const skew = 2.6 * wave(u, 2, 0.4) + 0.8 * wave(u, 4, 1.3);
  const lean = 1.2 * wave(u, 1, 0.9);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 1040, { ty: -lift, sx, sy })}>
          {parts.bodyVas}
          {parts.innerPot}
          <g transform={`translate(540 780) rotate(${lean}) skewX(${skew}) translate(-540 -780)`}>
            {parts.batangRanting}
            {BUDS.map((d, i) => {
              const k = 1 + 0.1 * wave(u, 2, i * 1.1);
              return (
                <g key={`b${i}`} transform={tf(d.cx, d.cy, { sx: k, sy: k })}>
                  {d.el}
                </g>
              );
            })}
            {FLOWERS.map((d, i) => {
              const k = 1 + 0.07 * wave(u, 2, i * 1.3 + 0.5);
              return (
                <g key={`f${i}`} transform={tf(d.cx, d.cy, { rotate: 9 * wave(u, 1, i * 1.05), sx: k, sy: k })}>
                  {d.el}
                </g>
              );
            })}
          </g>
        </g>
      </g>
    </Stage>
  );
};
