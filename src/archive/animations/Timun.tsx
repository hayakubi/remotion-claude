import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, nested, parts } from "../../svg/Timun";
import { TAU, blink, tf } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Timun (8 detik, loop mulus): timun berayun pelan dari ujung tangkainya,
 * tangkainya ikut melambai, dan matanya berkedip dua kali per loop.
 */
export const Timun: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 2 * Math.sin(TAU * u);
  const stem = 4 * Math.sin(TAU * u + 0.7);
  const lid = blink(u, 2, 0.25, 0.05);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(560, 600, { rotate: sway })}>
          <g transform={tf(815, 160, { rotate: stem })}>{parts.tangkai}</g>
          {parts.body}
          <g transform={tf(564.2, 456.92, { sy: 1 - 0.9 * lid })}>{nested.mataKiri}</g>
          <g transform={tf(722.46, 501.54, { sy: 1 - 0.9 * lid })}>{nested.mataKanan}</g>
          {nested.mulut}
        </g>
      </g>
    </Stage>
  );
};
