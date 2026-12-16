import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, nested } from "../../svg/Tomat";
import { TAU, blink, tf, twinkle } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Tomat (8 detik, loop mulus): tomat bernapas pelan dari dasarnya, tangkai
 * daunnya bergoyang, kilau di permukaannya berdenyut, dan matanya berkedip
 * dua kali per loop.
 */
export const Tomat: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const breathe = 0.012 * Math.sin(TAU * u);
  const leaves = 4 * Math.sin(TAU * u);
  const lid = blink(u, 2, 0.3, 0.05);
  const shine = 0.7 + 0.3 * twinkle(u, 1);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 960, { sx: 1 + breathe, sy: 1 - breathe })}>
          {nested.bodyTomat}
          <g transform={tf(530, 250, { rotate: leaves })}>{nested.tangkaiDaun}</g>
          <g opacity={shine}>{nested.highlight}</g>
          <g transform={tf(410.09, 642.17, { sy: 1 - 0.9 * lid })}>{nested.mataKiri}</g>
          <g transform={tf(698.71, 611.73, { sy: 1 - 0.9 * lid })}>{nested.mataKanan}</g>
          {nested.blushKiri}
          {nested.blushKanan}
          {nested.mulut}
        </g>
      </g>
    </Stage>
  );
};
