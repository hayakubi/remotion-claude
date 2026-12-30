import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

import { defs, parts, nested } from "../svg/05-val-bag";

const S = 0.85;

/**
 * Tas belanja hati (8 detik, loop mulus): tas melayang pelan dan miring dari dasar, tali jinjing
 * berayun mengikuti dengan sedikit tertinggal (berengsel di lubang tali), hati putih berdenyut.
 */
export const VALBag: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 14 * wave(u, 2, 0.4);
  const tilt = 2.2 * wave(u, 2, 1.2);
  const handle = 2.4 * wave(u, 2, 0.2);
  const beat = 1 + 0.06 * Math.max(0, wave(u, 4, 0)) ** 2;

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(620, 1000, { ty: hover, rotate: tilt })}>
          <g transform={tf(523, 417, { rotate: handle })}>{nested.taliB}</g>
          <g id="bag">
            {nested.bagB}
            {nested.bagSide}
            {nested.bagF}
            <g transform={tf(450, 670, { sx: beat, sy: beat })}>{nested.hatiPutih}</g>
          </g>
          {parts.lubangtaliL}
          {parts.lubangtaliR}
          <g transform={tf(523, 417, { rotate: handle })}>{parts.taliF}</g>
        </g>
      </g>
    </Stage>
  );
};
