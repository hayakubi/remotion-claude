import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Pivot } from "../../components/Fx";
import { Stage } from "../../components/Stage";
import { defs, kids, parts } from "../../svg/Terompet";
import { TAU, tf } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;
const MOUTH = { x: 830, y: 350 };

/**
 * Terompet (8 detik, loop mulus): terompet bergoyang di pangkalnya, mulutnya
 * mengembang dua kali per loop seperti sedang ditiup, dan percikan keluar dari mulut.
 */
export const Terompet: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const tilt = 3 * Math.sin(TAU * u);
  const puff = Math.pow(Math.max(0, Math.sin(TAU * 2 * u)), 6);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(150, 820, { rotate: tilt })}>
          {parts.bodyTerompet}
          <g transform={tf(MOUTH.x, MOUTH.y, { sx: 1 + 0.05 * puff, sy: 1 + 0.05 * puff })}>
            {parts.lubangTerompet}
          </g>
        </g>
        {kids.sparks.map((el, i) => (
          <Pivot key={i} rotate={i * 20 * puff} sx={0.3 + 0.9 * puff} sy={0.3 + 0.9 * puff} opacity={puff}>
            {el}
          </Pivot>
        ))}
      </g>
    </Stage>
  );
};
