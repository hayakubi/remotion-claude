import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/01-LNY-awan";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Awan emas (8 detik, loop mulus): melayang mengikuti lintasan lonjong (elips miring),
 * condong dan berputar pelan, badannya mengembang-mengempis bergantian di sumbu x dan y
 * seperti gumpalan uap.
 */
export const LNYAwan: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const x = 34 * wave(u, 1, 0.4) + 8 * wave(u, 2, 1.2);
  const y = -26 * wave(u, 1, 1.9) + 6 * wave(u, 2, 0.3);
  const rot = 2.4 * wave(u, 1, 1.2);
  const skew = 1.8 * wave(u, 2, 0.5);
  const puff = 0.03 * wave(u, 1, 1.6) + 0.008 * wave(u, 2, 0.2);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={`translate(${x} ${y})`}>
          <g
            transform={`translate(540 540) rotate(${rot}) skewX(${skew}) scale(${1 + puff} ${1 - puff}) translate(-540 -540)`}
          >
            {parts.motifAwan}
          </g>
        </g>
      </g>
    </Stage>
  );
};
