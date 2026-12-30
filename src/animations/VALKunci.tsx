import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

import { defs, parts } from "../svg/05-val-kunci";

const S = 0.85;

/**
 * Kunci berkepala hati (8 detik, loop mulus): kunci melayang pelan dan miring dari tengahnya,
 * seperti berputar mencari lubang, kepala hati berdenyut tipis.
 */
export const VALKunci: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 14 * wave(u, 2, 0.3);
  const sway = 3.4 * wave(u, 2, 1.1);
  const beat = 1 + 0.045 * Math.max(0, wave(u, 4, 0.2)) ** 2;

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 560, { ty: hover, rotate: sway })}>
          {parts.polaKunci}
          <g transform={tf(660, 320, { sx: beat, sy: beat })}>{parts.hati}</g>
          {parts.body}
          {parts.lingkaran}
        </g>
      </g>
    </Stage>
  );
};
