import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, parts } from "../../svg/Radish";
import { TAU, tf, twinkle } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Radish (8 detik, loop mulus): radish bernapas pelan, daun-daunnya berayun
 * dari pangkalnya dengan fase berbeda, dan kilau putihnya berkedip.
 */
export const Radish: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const breathe = 0.012 * Math.sin(TAU * u);
  const leaves = 5 * Math.sin(TAU * u);
  const shine = 0.6 + 0.4 * twinkle(u, 2);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(560, 960, { sx: 1 + breathe, sy: 1 - breathe })}>
          {parts.body}
          <g opacity={shine}>{parts.highlight}</g>
          {parts.face}
          <g transform={tf(560, 500, { rotate: leaves })}>{parts.daun}</g>
        </g>
      </g>
    </Stage>
  );
};
