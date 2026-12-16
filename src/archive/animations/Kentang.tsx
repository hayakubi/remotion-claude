import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, parts } from "../../svg/Kentang";
import { TAU, blink, tf, twinkle } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Kentang (8 detik, loop mulus): kentang bergoyang pelan seperti sedang
 * menggelinding di tempat, kilau di permukaannya berdenyut, dan matanya
 * berkedip dua kali per loop.
 */
export const Kentang: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const wobble = 2 * Math.sin(TAU * u);
  const breathe = 0.01 * Math.sin(TAU * u);
  const lid = blink(u, 2, 0.1, 0.05);
  const shine = 0.7 + 0.3 * twinkle(u, 1);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 950, { rotate: wobble, sx: 1 + breathe, sy: 1 - breathe })}>
          {parts.body}
          <g transform={tf(432.54, 560.88, { sy: 1 - 0.9 * lid })}>{parts.mataKiri}</g>
          <g transform={tf(647.79, 471.52, { sy: 1 - 0.9 * lid })}>{parts.mataKanan}</g>
          {parts.mulut}
          <g opacity={shine}>{parts.highlight}</g>
          {parts.bercak}
        </g>
      </g>
    </Stage>
  );
};
