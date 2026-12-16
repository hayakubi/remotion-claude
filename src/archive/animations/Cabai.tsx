import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, parts } from "../../svg/Cabai";
import { TAU, blink, tf, twinkle } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Cabai (8 detik, loop mulus): cabai bergoyang pelan, tangkainya melambai
 * berlawanan arah, kilau di permukaannya berdenyut, dan matanya berkedip dua kali per loop.
 */
export const Cabai: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 1.5 * Math.sin(TAU * u);
  const stem = 3 * Math.sin(TAU * u + 0.9);
  const lid = blink(u, 2, 0.3, 0.05);
  const shine = 0.7 + 0.3 * twinkle(u, 1);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(520, 620, { rotate: sway })}>
          {parts.body}
          <g opacity={shine}>{parts.highlight}</g>
          <g transform={tf(607.75, 536.92, { sy: 1 - 0.9 * lid })}>{parts.mataKiri}</g>
          <g transform={tf(755.9, 586.42, { sy: 1 - 0.9 * lid })}>{parts.mataKanan}</g>
          {parts.mulut}
          <g transform={tf(760, 300, { rotate: stem })}>{parts.batang}</g>
        </g>
      </g>
    </Stage>
  );
};
