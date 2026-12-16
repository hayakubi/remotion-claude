import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, nested, parts } from "../../svg/Terong";
import { TAU, blink, tf } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Terong (8 detik, loop mulus): terong bergoyang pelan dari tangkainya,
 * kepala daunnya ikut melambai, dan matanya berkedip dua kali per loop.
 */
export const Terong: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 1.5 * Math.sin(TAU * u);
  const cap = 2 * Math.sin(TAU * u + 0.8);
  const lid = blink(u, 2, 0.2, 0.05);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(520, 260, { rotate: sway })}>
          {parts.body}
          {parts.highlight}
          <g transform={tf(439.65, 588.9, { sy: 1 - 0.9 * lid })}>{nested.mataKiri}</g>
          <g transform={tf(663.79, 606.68, { sy: 1 - 0.9 * lid })}>{nested.mataKanan}</g>
          {nested.mulut}
          <g transform={tf(700, 300, { rotate: cap })}>{parts.batangDaun}</g>
        </g>
      </g>
    </Stage>
  );
};
