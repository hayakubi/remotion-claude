import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Pivot } from "../../components/Fx";
import { Stage } from "../../components/Stage";
import { defs, kids, parts } from "../../svg/Botol";
import { TAU, tf, twinkle } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9; // skala agar percikan dan dasar botol tidak terpotong kanvas

/**
 * Botol (8 detik, loop mulus): botol bergoyang di atas titik tumpunya seperti
 * sedang dituang, cincin di leher berputar, dan percikan berkedip bergantian.
 */
export const Botol: React.FC<SceneProps> = ({ background, shadow }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const rock = 3.5 * Math.sin(TAU * u);
  const bob = -8 * Math.abs(Math.sin(Math.PI * 2 * u));
  const ring = 12 * Math.sin(TAU * 2 * u + 0.6);

  return (
    <Stage
      background={background}
      ground={shadow ? { x: 420, y: 955, width: 520, scale: 1 - 0.1 * Math.abs(Math.sin(Math.PI * 2 * u)) } : undefined}
    >
      {defs}
      <g transform={`translate(0 ${bob}) ${tf(540, 540, { sx: S, sy: S })}`}>
        <g transform={tf(315, 990, { rotate: rock })}>
          {parts.bodyBotol}
          <g transform={tf(700, 265, { rotate: ring })}>{parts.ringBotol}</g>
        </g>
        {kids.sparks.map((el, i) => {
          const s = twinkle(u, 2, i * 0.14);
          return (
            <Pivot key={i} rotate={20 * Math.sin(TAU * (u + i * 0.1))} sx={0.4 + 0.7 * s} sy={0.4 + 0.7 * s} opacity={0.3 + 0.7 * s}>
              {el}
            </Pivot>
          );
        })}
      </g>
    </Stage>
  );
};
