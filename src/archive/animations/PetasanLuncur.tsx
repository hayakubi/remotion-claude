import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Pivot } from "../../components/Fx";
import { Stage } from "../../components/Stage";
import { defs, kids, parts } from "../../svg/PetasanLuncur";
import { TAU, tf } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Petasan meluncur (8 detik, loop mulus): petasan gemetar seperti akan
 * diluncurkan, kepalanya bergoyang naik-turun, dan percikan meletus di ujung
 * sumbu dua kali per loop.
 */
export const PetasanLuncur: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const tremble = 1.2 * Math.sin(TAU * 4 * u);
  const head = 8 * Math.sin(TAU * 2 * u);
  const pop = Math.pow(Math.max(0, Math.sin(TAU * 2 * u)), 8);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(470, 600, { rotate: tremble })}>
          {parts.bodyPetasan}
          <g transform={`translate(${head * 0.6} ${-head})`}>{parts.kepalaPetasan}</g>
          {parts.tutupBawahPetasan}
          {parts.gagangPetasan}
        </g>
        {kids.sparks.map((el, i) => (
          <Pivot key={i} rotate={i * 30 * pop} sx={0.3 + 0.9 * pop} sy={0.3 + 0.9 * pop} opacity={pop}>
            {el}
          </Pivot>
        ))}
      </g>
    </Stage>
  );
};
