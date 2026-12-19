import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/02-val-choco";
import { tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const CHOCO = [
  { el: parts.choco4, cx: 228, cy: 501, ph: 0.0 },
  { el: parts.choco3, cx: 334, cy: 642, ph: 0.35 },
  { el: parts.choco2, cx: 517, cy: 663, ph: 0.7 },
  { el: parts.choco1, cx: 428, cy: 483, ph: 1.05 },
];

/**
 * Kotak cokelat hati (8 detik, loop mulus): kotak bergoyang riang, tutup hati membuka dan
 * menutup dari engselnya (pita ikut tutup), keempat cokelat melompat bergantian dari
 * kotak, dan ujung pita mengibas dengan jeda.
 */
export const VALChoco: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const bob = 12 * wave(u, 2, 0.4);
  const rock = 2.2 * wave(u, 2, 1.1);
  const lid = -4 + 6 * wave(u, 2, 0.1);
  const tailR = 7 * wave(u, 4, -0.8);
  const tailL = -7 * wave(u, 4, -1.2);
  const knot = 1 + 0.05 * wave(u, 4, 0.2);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(430, 860, { ty: bob, rotate: rock })}>
          {parts.mainBody}
          {parts.outerBody}
          {parts.innerBody}
          {CHOCO.map((c, i) => {
            const h = bounce(u, 4, c.ph * 2);
            const land = Math.pow(1 - h, 4);
            return (
              <g
                key={i}
                transform={tf(c.cx, c.cy + 40, {
                  ty: -26 * h,
                  sx: 1 + 0.07 * land - 0.02 * h,
                  sy: 1 - 0.09 * land + 0.04 * h,
                })}
              >
                {c.el}
              </g>
            );
          })}
          <g transform={tf(640, 720, { rotate: lid })}>
            {parts.tutup}
            {nested.shadow}
            <g transform={tf(790, 450, { rotate: tailR })}>{nested.talipitaR}</g>
            {nested.daunpitaR}
            <g transform={tf(740, 450, { rotate: tailL })}>{nested.talipitaL}</g>
            {nested.daunpitaL}
            <g transform={tf(768, 430, { sx: knot, sy: knot })}>{nested.ikatan}</g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
