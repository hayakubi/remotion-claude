import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Pivot } from "../../components/Fx";
import { Stage } from "../../components/Stage";
import { defs, kids, parts } from "../../svg/GelasCheers";
import { TAU, tf } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Dua gelas bersulang (8 detik, loop mulus): gelas condong ke tengah lalu
 * saling berdenting dua kali per loop, dan percikan muncul di tiap dentingan.
 */
export const GelasCheers: React.FC<SceneProps> = ({ background, shadow }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 1.5 * Math.sin(TAU * u);
  // Dentingan: puncak tajam dua kali per loop, selain itu nyaris nol.
  const clink = Math.pow(Math.max(0, Math.sin(TAU * 2 * u)), 16);

  const left = tf(250, 960, { rotate: sway + 6 * clink });
  const right = tf(830, 960, { rotate: -sway - 6 * clink });

  return (
    <Stage
      background={background}
      ground={shadow ? { y: 955, width: 760, scale: 1 - 0.05 * clink } : undefined}
    >
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={left}>{parts.gelasKiri}</g>
        <g transform={right}>{parts.gelasKanan}</g>
        {kids.sparks.map((el, i) => (
          <Pivot key={i} rotate={i * 15 * clink} sx={0.3 + 0.9 * clink} sy={0.3 + 0.9 * clink} opacity={clink}>
            {el}
          </Pivot>
        ))}
      </g>
    </Stage>
  );
};
