import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/01-LNY-gapura";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Gapura (8 detik, loop mulus): gerbang melayang pelan, kedua lampionnya berayun seperti
 * pendulum dengan rumbai yang tertinggal, dan cahaya hangat di dalam lampion berdenyut
 * bergantian (kiri dan kanan) seperti nyala lilin.
 */
export const LNYGapura: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const bob = 10 * wave(u, 1, 0.5) + 3 * wave(u, 2, 1.3);
  const tilt = 0.6 * wave(u, 1) + 0.2 * wave(u, 3, 0.9);

  const swingL = 9 * wave(u, 1, 0.2) + 3 * wave(u, 3, 0.9);
  const swingR = 9 * wave(u, 1, 0.2 + 1.9) + 3 * wave(u, 3, 2.8);
  const tasselL = 13 * wave(u, 2, -0.9);
  const tasselR = 13 * wave(u, 2, -0.9 + 1.9);
  const glowL = 0.2 + 0.16 * (0.5 + 0.5 * wave(u, 2, 0.3));
  const glowR = 0.2 + 0.16 * (0.5 + 0.5 * wave(u, 2, 0.3 + Math.PI));

  return (
    <Stage background={background}>
      {defs}
      <defs>
        <radialGradient id="gapura-glow">
          <stop offset="0" stopColor="#FFD76A" stopOpacity="1" />
          <stop offset="1" stopColor="#FFD76A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 950, { ty: bob, rotate: tilt })}>
          {parts.penghubungTiang}
          {parts.tiangKanan}
          {parts.tiangKiri}
          <g transform={tf(183, 413, { rotate: swingL })}>
            <circle cx={185} cy={620} r={150} fill="url(#gapura-glow)" opacity={glowL} />
            {nested.bodyLampion}
            <g transform={tf(185, 700, { rotate: tasselL })}>{nested.rumbai}</g>
            {nested.bottomKuning}
            {nested.tali}
            {nested.topKuning}
          </g>
          <g transform={tf(897, 413, { rotate: swingR })}>
            <circle cx={895} cy={620} r={150} fill="url(#gapura-glow)" opacity={glowR} />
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
