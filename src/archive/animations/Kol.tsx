import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, nested, parts } from "../../svg/Kol";
import { TAU, blink, tf } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Kol (8 detik, loop mulus): kepala kol bernapas pelan, daun luarnya bergoyang
 * dan daun dalamnya berayun berlawanan arah, lalu matanya berkedip dua kali per loop.
 */
export const Kol: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const breathe = 0.012 * Math.sin(TAU * u);
  const outer = 1.5 * Math.sin(TAU * u);
  const inner = -2 * Math.sin(TAU * u);
  const lid = blink(u, 2, 0.35, 0.05);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 950, { sx: 1 + breathe, sy: 1 - breathe })}>
          <g transform={tf(540, 950, { rotate: outer })}>
            {parts.daunLuar}
            <g transform={tf(540, 620, { rotate: inner })}>{parts.daunDalam}</g>
            <g transform={tf(481.98, 575.88, { sy: 1 - 0.9 * lid })}>{nested.mataKiri}</g>
            <g transform={tf(705.07, 603.31, { sy: 1 - 0.9 * lid })}>{nested.mataKanan}</g>
            {nested.mulut}
          </g>
        </g>
      </g>
    </Stage>
  );
};
