import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, kids, parts } from "../svg/02-val-giftbox";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Kotak kado pita merah (8 detik, loop mulus): kotak melayang pelan sambil bergoyang, tutup
 * selalu menempel pada badan kotak (tanpa celah), kedua loop pita mengepak bergantian dan
 * ujung pita mengibas.
 */
export const VALGiftbox: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 16 * wave(u, 2, 0.3);
  const rock = 2.4 * wave(u, 2, 0.5);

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
        <g transform={tf(548, 1019, { ty: hover, rotate: rock })}>
          {parts.bodyBox}
          <g>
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
