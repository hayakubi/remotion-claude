import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/04-ied-masjid2";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import { Sparkle } from "./sparkle";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Jendela masjid berbingkai emas (8 detik, loop mulus): bingkai dan latar diam (tidak
 * melayang). Kedua lentera berayun seperti bandul dari tali (bergantian), kedua ornamen
 * gantung berayun lebih lebar dengan jeda, kilau bintang berkedip di langit jendela.
 */
export const IEDMasjid2: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const lanternL = 5 * wave(u, 2, 0.2) + 1 * wave(u, 4, 1.0);
  const lanternR = 5 * wave(u, 2, 0.2 + 2.6) + 1 * wave(u, 4, 2.4);
  const ornL = 7 * wave(u, 2, 0.2 - 0.9) + 1.5 * wave(u, 4, 0.4);
  const ornR = 7 * wave(u, 2, 0.2 + 2.6 - 0.9) + 1.5 * wave(u, 4, 1.8);
  const k = (ph: number) => Math.pow(0.5 + 0.5 * wave(u, 2, ph), 3);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        {parts.backgroundHijau}
        {parts.layer2}
        <g transform={tf(335, 280, { rotate: lanternL })}>{parts.lenteraR}</g>
        <g transform={tf(422, 229, { rotate: ornL })}>{parts.ornamenL}</g>
        <g transform={tf(745, 280, { rotate: lanternR })}>{parts.lenteraR2}</g>
        <g transform={tf(658, 229, { rotate: ornR })}>{parts.ornamenR}</g>
        {parts.frameKuning}
        <Sparkle x={540} y={330} k={k(0.0)} size={0.8} fill="#F7C45A" />
        <Sparkle x={490} y={470} k={k(2.2)} size={0.65} fill="#F7C45A" />
        <Sparkle x={595} y={420} k={k(4.4)} size={0.7} fill="#F7C45A" />
      </g>
    </Stage>
  );
};
