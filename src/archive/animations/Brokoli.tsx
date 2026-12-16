import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, nested } from "../../svg/Brokoli";
import { TAU, blink, tf } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Brokoli (8 detik, loop mulus): kepala depan dan belakang brokoli naik-turun
 * dengan fase berlawanan, batangnya bergoyang pelan, dan matanya berkedip dua kali per loop.
 */
export const Brokoli: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const front = 6 * Math.sin(TAU * u);
  const back = -3 * Math.sin(TAU * u);
  const stem = 1.2 * Math.sin(TAU * u + 0.4);
  const lid = blink(u, 2, 0.3, 0.05);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={`translate(0 ${back})`}>{nested.kepalaBelakang}</g>
        <g transform={tf(560, 980, { rotate: stem })}>{nested.batang}</g>
        <g transform={`translate(0 ${front})`}>
          {nested.kepalaDepan}
          {nested.mulut}
          <g transform={tf(459.23, 719.42, { sy: 1 - 0.9 * lid })}>{nested.mataKiri}</g>
          <g transform={tf(664.19, 708.73, { sy: 1 - 0.9 * lid })}>{nested.mataKanan}</g>
        </g>
      </g>
    </Stage>
  );
};
