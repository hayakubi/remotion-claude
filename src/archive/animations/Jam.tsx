import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Pivot } from "../../components/Fx";
import { Stage } from "../../components/Stage";
import { defs, kids, nested, parts } from "../../svg/Jam";
import { TAU, tf, twinkle } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;
const CENTER = { x: 506.17, y: 612.43 };

/**
 * Jam (8 detik, loop mulus): jam bergoyang halus, jarum menit berputar dua kali
 * dan jarum jam sekali per loop (gaya time-lapse), dan kilau di sekitar jam berkedip.
 */
export const Jam: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const bob = 6 * Math.sin(TAU * u);
  const minute = 720 * u; // dua putaran per loop (tetap mulus)
  const hour = 360 * u; // satu putaran per loop

  return (
    <Stage background={background}>
      {defs}
      <g transform={`translate(0 ${bob}) ${tf(540, 540, { sx: S, sy: S })}`}>
        {parts.bodyJam}
        {parts.mukaJam}
        {parts.labelAngka}
        <g transform={tf(CENTER.x, CENTER.y, { rotate: minute })}>{nested.jarumPanjang}</g>
        <g transform={tf(CENTER.x, CENTER.y, { rotate: hour })}>{nested.jarumPendek}</g>
        {nested.lingkaranTengah}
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
