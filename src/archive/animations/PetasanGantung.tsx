import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Pivot } from "../../components/Fx";
import { Stage } from "../../components/Stage";
import { defs, kids, parts } from "../../svg/PetasanGantung";
import { TAU, tf, twinkle } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Rangkaian petasan gantung (8 detik, loop mulus): seluruh rangkaian berayun
 * dari simpul tali, tiap petasan bergoyang dengan fase berbeda, dan percikan
 * berkedip.
 */
export const PetasanGantung: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const swing = 2.5 * Math.sin(TAU * u);
  const wob = (p: number, a = 3) => a * Math.sin(TAU * u + p);

  return (
    <Stage background={background}>
      {defs}
      <g transform={`${tf(540, 540, { sx: S, sy: S })} ${tf(490, 338, { rotate: swing })}`}>
        {parts.tali}
        <g transform={tf(680, 420, { rotate: wob(0) })}>{parts.petasanAtasKanan}</g>
        <g transform={tf(330, 420, { rotate: -wob(1.2) })}>{parts.petasanAtasKiri}</g>
        <g transform={tf(700, 720, { rotate: wob(2.4) })}>{parts.petasanBawahKanan}</g>
        <g transform={tf(320, 700, { rotate: -wob(3.6) })}>{parts.petasanBawahKiri}</g>
        <g transform={tf(530, 880, { rotate: wob(4.8, 2) })}>{parts.petasanTengah}</g>
        {parts.pita}
        {kids.sparks.map((el, i) => {
          const s = twinkle(u, 2, i * 0.5);
          return (
            <Pivot key={i} rotate={20 * Math.sin(TAU * (u + i * 0.3))} sx={0.4 + 0.7 * s} sy={0.4 + 0.7 * s} opacity={0.3 + 0.7 * s}>
              {el}
            </Pivot>
          );
        })}
      </g>
    </Stage>
  );
};
