import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, nested, parts } from "../../svg/BawangBombai";
import { TAU, blink, tf, twinkle } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Bawang bombai (8 detik, loop mulus): umbinya bernapas pelan, akar di bawah
 * dan tunas di atas bergoyang dengan fase berbeda, dan matanya berkedip dua kali per loop.
 */
export const BawangBombai: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const breathe = 0.012 * Math.sin(TAU * u);
  const roots = 2 * Math.sin(TAU * u);
  const sprout = 4 * Math.sin(TAU * u + 0.6);
  const lid = blink(u, 2, 0.4, 0.05);
  const shine = 0.6 + 0.4 * twinkle(u, 2);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 950, { sx: 1 + breathe, sy: 1 - breathe })}>
          <g transform={tf(500, 950, { rotate: roots })}>{parts.akar}</g>
          <g transform={tf(540, 260, { rotate: sprout })}>{parts.kuncupBelakang}</g>
          {parts.body}
          <g opacity={shine}>{parts.highlight}</g>
          <g transform={tf(427.29, 612.26, { sy: 1 - 0.9 * lid })}>{nested.mataKiri}</g>
          <g transform={tf(661.53, 596.93, { sy: 1 - 0.9 * lid })}>{nested.mataKanan}</g>
          {nested.mulut}
        </g>
      </g>
    </Stage>
  );
};
