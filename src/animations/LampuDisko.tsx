import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Pivot } from "../components/Fx";
import { Stage } from "../components/Stage";
import { defs, kids, parts } from "../svg/LampuDisko";
import { TAU, tf, twinkle } from "../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Lampu disko (8 detik, loop mulus): bola disko berayun pelan dari kaitnya,
 * berputar tepat satu putaran per loop, dan bintang kilau berkedip.
 */
export const LampuDisko: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const swing = 3 * Math.sin(TAU * u);
  const spin = 360 * u; // satu putaran penuh = seamless

  return (
    <Stage background={background}>
      {defs}
      <g transform={`translate(0 -45) ${tf(540, 540, { sx: S, sy: S })} ${tf(510, 78, { rotate: swing })}`}>
        {parts.pengait}
        <g transform={tf(512, 610, { rotate: spin })}>{parts.bodyLampu}</g>
        {kids.sparks.map((el, i) => {
          const s = twinkle(u, 2, i * 0.33);
          return (
            <Pivot key={i} rotate={25 * Math.sin(TAU * (u + i * 0.2))} sx={0.4 + 0.7 * s} sy={0.4 + 0.7 * s} opacity={0.3 + 0.7 * s}>
              {el}
            </Pivot>
          );
        })}
      </g>
    </Stage>
  );
};
