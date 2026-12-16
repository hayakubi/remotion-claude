import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, nested, parts } from "../../svg/Paprika";
import { TAU, blink, tf } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Paprika (8 detik, loop mulus): badan paprika bernapas pelan, batangnya
 * bergoyang seperti ditiup angin, dan matanya berkedip dua kali per loop.
 */
export const Paprika: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const breathe = 0.01 * Math.sin(TAU * u);
  const stem = 3 * Math.sin(TAU * u);
  const lid = blink(u, 2, 0.45, 0.05);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 950, { sx: 1 + breathe, sy: 1 - breathe })}>
          {parts.backBody}
          <g transform={tf(560, 320, { rotate: stem })}>{parts.batang}</g>
          {parts.mainBody}
          <g transform={tf(402.33, 602.53, { sy: 1 - 0.9 * lid })}>{nested.mataKiri}</g>
          <g transform={tf(651.44, 626.24, { sy: 1 - 0.9 * lid })}>{nested.mataKanan}</g>
          {nested.mulut}
        </g>
      </g>
    </Stage>
  );
};
