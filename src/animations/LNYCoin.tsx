import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/01-LNY-coin";
import { TAU, tf } from "../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Koin (8 detik, loop mulus): koin berputar seperti dibalik (lebar horizontalnya
 * naik-turun), pita atasnya bergoyang pelan, dan pita bawahnya ikut melambai.
 */
export const LNYCoin: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const flip = 0.6 + 0.4 * Math.cos(TAU * u);
  const top = 2 * Math.sin(TAU * u);
  const tail = 4 * Math.sin(TAU * u + 1);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 200, { rotate: top })}>{parts.pitaPola}</g>
        <g transform={tf(540, 800, { rotate: tail })}>{parts.pita}</g>
        <g transform={tf(540, 560, { sx: flip })}>{parts.coin}</g>
      </g>
    </Stage>
  );
};
