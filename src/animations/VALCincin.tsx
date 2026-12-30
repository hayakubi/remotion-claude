import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

import { defs, parts } from "../svg/05-val-cincin";

const S = 0.9;

/**
 * Cincin dan hati permata (8 detik, loop mulus): dua cincin melayang bergantian dan miring tipis
 * dari pusatnya, hati di atasnya melayang, bergoyang, dan berdenyut.
 */
export const VALCincin: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hoverL = 12 * wave(u, 2, 0.2);
  const hoverR = 12 * wave(u, 2, 0.2 + Math.PI);
  const tiltL = 2.5 * wave(u, 2, 1.0);
  const tiltR = -2.5 * wave(u, 2, 1.0);
  const heartY = 10 * wave(u, 2, 1.4);
  const heartRot = 4 * wave(u, 2, 0.3);
  const beat = 1 + 0.07 * Math.max(0, wave(u, 4, 0.2)) ** 2;

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(362, 713, { ty: hoverL, rotate: tiltL })}>{parts.ringLb}</g>
        <g transform={tf(732, 628, { ty: hoverR, rotate: tiltR })}>{parts.ringRt}</g>
        <g transform={tf(570, 230, { ty: heartY, rotate: heartRot, sx: beat, sy: beat })}>{parts.hati}</g>
      </g>
    </Stage>
  );
};
