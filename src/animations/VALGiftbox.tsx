import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, kids, parts } from "../svg/02-val-giftbox";
import { tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Kotak kado pita merah (8 detik, loop mulus): kotak melompat 2 kali per loop dengan
 * squash & stretch, tutup dan pita terangkat lalu menutup lagi dengan jeda (efek
 * mengetuk-ngetuk), kedua loop pita mengepak bergantian dan ujung pita mengibas.
 */
export const VALGiftbox: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 2);
  const sq = Math.pow(1 - b, 4);
  const lift = 28 * b;
  const sx = 1 + 0.045 * sq - 0.015 * b;
  const sy = 1 - 0.065 * sq + 0.03 * b;
  const rock = 1.8 * wave(u, 2, 0.5);

  const lidB = bounce(u, 2, 0.5);
  const lid = -22 * lidB;
  const lidRot = 2.5 * wave(u, 2, 1.0);

  const loopR = 6 * wave(u, 2, -0.8) + 1.5 * wave(u, 4, 0.3);
  const loopL = -6 * wave(u, 2, -1.2) - 1.5 * wave(u, 4, 0.7);
  const tailR = 6 * wave(u, 2, -1.6);
  const tailL = -6 * wave(u, 2, -2.0);
  const knot = 1 + 0.05 * wave(u, 4, 0.2);
  const shadows = Array.isArray(kids.shadowPita) ? kids.shadowPita : [parts.shadowPita];

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(548, 1019, { ty: -lift, rotate: rock, sx, sy })}>
          {parts.bodyBox}
          <g transform={tf(540, 560, { ty: lid, rotate: lidRot })}>
            {parts.tutupBox}
            {shadows.map((x, i) => (
              <g key={i}>{x}</g>
            ))}
            <g transform={tf(540, 300, { rotate: loopL })}>{parts.pitaL}</g>
            <g transform={tf(500, 400, { rotate: tailL })}>{parts.taliL}</g>
            <g transform={tf(600, 400, { rotate: tailR })}>{parts.taliR}</g>
            <g transform={tf(560, 300, { rotate: loopR })}>{parts.pitaR}</g>
            <g transform={tf(549, 303, { sx: knot, sy: knot })}>{parts.ikatan}</g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
