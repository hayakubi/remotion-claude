import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, nested, parts } from "../../svg/Ubiungu";
import { TAU, blink, tf, twinkle } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Ubi ungu (8 detik, loop mulus): ubi bergoyang pelan dari pusatnya, ujung
 * kuningnya ikut bergerak, kilau berkedip, dan matanya berkedip dua kali per loop.
 */
export const Ubiungu: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 1.5 * Math.sin(TAU * u);
  const tip = 2 * Math.sin(TAU * u + 1);
  const lid = blink(u, 2, 0.5, 0.05);
  const shine = 0.7 + 0.3 * twinkle(u, 2);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(520, 900, { rotate: sway })}>
          {parts.body}
          <g transform={tf(438.75, 492.85, { sy: 1 - 0.9 * lid })}>{nested.mataKiri}</g>
          <g transform={tf(652.2, 548.14, { sy: 1 - 0.9 * lid })}>{nested.mataKanan}</g>
          {nested.mulut}
          <g opacity={shine}>{parts.highlight}</g>
          <g transform={tf(330, 830, { rotate: tip })}>{parts.ujungKuning}</g>
        </g>
      </g>
    </Stage>
  );
};
