import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/01-LNY-gapura";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Gapura (8 detik, loop mulus): gerbang diam, hanya kedua lampionnya berayun seperti
 * pendulum dengan rumbai yang tertinggal.
 */
export const LNYGapura: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;


  const swingL = 9 * wave(u, 1, 0.2) + 3 * wave(u, 3, 0.9);
  const swingR = 9 * wave(u, 1, 0.2 + 1.9) + 3 * wave(u, 3, 2.8);
  const tasselL = 13 * wave(u, 2, -0.9);
  const tasselR = 13 * wave(u, 2, -0.9 + 1.9);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g>
          {parts.penghubungTiang}
          {parts.tiangKanan}
          {parts.tiangKiri}
          <g transform={tf(183, 413, { rotate: swingL })}>
            {nested.bodyLampion}
            <g transform={tf(185, 700, { rotate: tasselL })}>{nested.rumbai}</g>
            {nested.bottomKuning}
            {nested.tali}
            {nested.topKuning}
          </g>
          <g transform={tf(897, 413, { rotate: swingR })}>
            {nested.bodyLampion2}
            <g transform={tf(895, 700, { rotate: tasselR })}>{nested.rumbai2}</g>
            {nested.bottomKuning2}
            {nested.tali2}
            {nested.topKuning2}
          </g>
          {parts.baseAtap}
          {parts.polaAtap}
          {parts.kuningAtapBawah}
          {parts.kuningAtapAtas}
        </g>
      </g>
    </Stage>
  );
};
