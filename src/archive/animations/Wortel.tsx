import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, nested } from "../../svg/Wortel";
import { TAU, blink, tf } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Wortel (8 detik, loop mulus): wortel bergoyang pelan dari daunnya, tiga helai
 * daun berayun dengan fase berbeda, dan matanya berkedip dua kali per loop.
 */
export const Wortel: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 1.5 * Math.sin(TAU * u);
  const leafL = 4 * Math.sin(TAU * u);
  const leafM = 3 * Math.sin(TAU * u + 0.6);
  const leafR = 4 * Math.sin(TAU * u + 1.2);
  const lid = blink(u, 2, 0.4, 0.05);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(570, 380, { rotate: sway })}>
          <g transform={tf(540, 375, { rotate: leafL })}>{nested.daunKiri}</g>
          <g transform={tf(580, 370, { rotate: leafM })}>{nested.daunTengah}</g>
          <g transform={tf(600, 370, { rotate: leafR })}>{nested.daunKanan}</g>
          {nested.bodyWortel}
          <g transform={tf(424.49, 545.8, { sy: 1 - 0.9 * lid })}>{nested.mataKiri}</g>
          {nested.mataKananWink}
          {nested.mulut}
        </g>
      </g>
    </Stage>
  );
};
