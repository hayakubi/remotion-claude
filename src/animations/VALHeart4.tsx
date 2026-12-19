import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-heart4";
import { TAU, tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Hati bersayap (8 detik, loop mulus): hati terbang naik-turun, kedua sayap mengepak
 * serempak 4 kali per loop (bergerak berlawanan arah dari pangkalnya), hati berdetak dan
 * badan miring mengikuti kepakan.
 */
export const VALHeart4: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 20 * wave(u, 2, 0.5);
  const flap = 13 * wave(u, 4, 0);
  const lean = 3 * wave(u, 2, 1.2);
  const beat = 0.5 + 0.5 * Math.sin(TAU * 4 * u + 0.6);
  const pulse = 1 + 0.045 * Math.pow(beat, 4);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(550, 560, { ty: hover, rotate: lean })}>
          <g transform={tf(690, 520, { rotate: -flap })}>{parts.wingR}</g>
          <g transform={tf(380, 500, { rotate: flap })}>{parts.wingL}</g>
          <g transform={tf(551, 700, { sx: pulse, sy: pulse })}>{parts.hati}</g>
        </g>
      </g>
    </Stage>
  );
};
