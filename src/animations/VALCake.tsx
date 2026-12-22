import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, kids, parts } from "../svg/02-val-cake";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const SPRINKLES = [
  [337, 394], [286, 549], [446, 474], [451, 606], [602, 579], [782, 515], [262, 607], [695, 407], [680, 432],
];

/**
 * Cupcake ceri (8 detik, loop mulus): cupcake melayang pelan sambil bergoyang. Krim di atas
 * bergoyang seperti jeli (terlambat dari wadahnya), ceri dan batangnya mengayun, meses
 * berputar dan berdenyut bergantian.
 */
export const VALCake: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 16 * wave(u, 2, 0.3);
  const rock = 2.2 * wave(u, 2, 0.8);

  const topSy = 1 + 0.025 * wave(u, 2, 1.2);
  const topSx = 1 - 0.018 * wave(u, 2, 1.2);
  const topRot = 2.2 * wave(u, 2, 0.4);

  const cherry = 4.5 * wave(u, 2, -1.0);
  const cherrySq = 1 + 0.03 * wave(u, 4, 0.3);
  const stem = 7 * wave(u, 2, -1.8) + 2 * wave(u, 4, 0.6);

  const meses = Array.isArray(kids.meses) ? kids.meses : [];

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(544, 1045, { ty: hover, rotate: rock })}>
          {parts.cupCake}
          <g transform={tf(540, 760, { rotate: topRot, sx: topSx, sy: topSy })}>
            {parts.cake}
            {meses.map((m, i) => {
              const [cx, cy] = SPRINKLES[i] ?? [520, 500];
              const k = 1 + 0.18 * wave(u, 2, i * 0.9);
              return (
                <g key={i} transform={tf(cx, cy, { rotate: 22 * wave(u, 2, i * 1.3 + 0.4), sx: k, sy: k })}>
                  {m}
                </g>
              );
            })}
            <g transform={tf(512, 350, { rotate: cherry, sx: 1 / cherrySq, sy: cherrySq })}>
              {parts.shadowCeri}
              {parts.ceri}
            </g>
            <g transform={tf(540, 215, { rotate: cherry + stem })}>{parts.batangCeri}</g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
