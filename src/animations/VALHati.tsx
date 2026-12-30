import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

import { defs, parts, nested } from "../svg/05-val-hati";

const S = 0.82;

/**
 * Hati berpita (8 detik, loop mulus): hati melayang dan miring pelan, berdetak dua kali per
 * loop bersama pita yang melingkarinya, simpul pita bernapas, ekor pita berayun dengan
 * sedikit tertinggal.
 */
export const VALHati: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 12 * wave(u, 2, 0.3);
  const tilt = 2.4 * wave(u, 2, 1.1);
  const beat = 1 + 0.04 * Math.max(0, wave(u, 4, 0.2)) ** 2;
  const tailR = 4 * wave(u, 2, 0.2);
  const tailL = -4 * wave(u, 2, 0.2 + 0.9);
  const loop = 1 + 0.035 * wave(u, 2, 0.8);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 900, { ty: hover, rotate: tilt })}>
          <g transform={tf(540, 600, { sx: beat, sy: beat })}>
            {parts.hati}
            {parts.pitaHorizontal}
            {parts.pitaShadow}
            <g id="pita">
              <g transform={tf(640, 482, { rotate: tailR })}>{nested.taliR}</g>
              <g transform={tf(650, 450, { sx: loop, sy: loop })}>{nested.pitaR}</g>
              <g transform={tf(600, 520, { rotate: tailL })}>{nested.taliL}</g>
              <g transform={tf(560, 470, { sx: loop, sy: loop })}>{nested.pitaL}</g>
              {nested.buletan}
            </g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
