import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Pivot } from "../../components/Fx";
import { Stage } from "../../components/Stage";
import { defs, kids, parts } from "../../svg/PartyBlow";
import { TAU, tf, twinkle } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Peniup pesta (8 detik, loop mulus): peniup bergoyang di ujung mulutnya, dan
 * tiga pita kecil di sekitarnya melayang naik-turun dengan fase berbeda.
 */
export const PartyBlow: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const rock = 2.5 * Math.sin(TAU * u);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(840, 480, { rotate: rock })}>
          {parts.tiupanBlower}
          {parts.bodyBlower}
        </g>
        {kids.sparks.map((el, i) => {
          const y = -18 * Math.sin(TAU * (u + i / 3));
          const s = twinkle(u, 2, i * 0.25);
          return (
            <g key={i} transform={`translate(0 ${y})`}>
              <Pivot rotate={20 * Math.sin(TAU * (u + i * 0.3))} sx={0.6 + 0.4 * s} sy={0.6 + 0.4 * s} opacity={0.5 + 0.5 * s}>
                {el}
              </Pivot>
            </g>
          );
        })}
      </g>
    </Stage>
  );
};
