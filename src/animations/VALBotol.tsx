import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-botol";
import { TAU, tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Botol hati (8 detik, loop mulus): botol bergoyang pelan dan melompat kecil 2 kali per
 * loop (squash & stretch dari dasar botol). Gabus mengetuk naik-turun dengan jeda, hati di
 * dalam berdenyut seperti detak jantung, pita mengibas dari simpulnya.
 */
export const VALBotol: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 2);
  const sq = Math.pow(1 - b, 4);
  const lift = 26 * b;
  const sx = 1 + 0.04 * sq - 0.012 * b;
  const sy = 1 - 0.055 * sq + 0.025 * b;
  const rock = 3.2 * wave(u, 2, 0.5) + 0.8 * wave(u, 4, 1.3);

  const cork = -10 * Math.pow(0.5 + 0.5 * wave(u, 2, -0.4), 3);
  const corkRot = 3 * wave(u, 2, -0.9);
  const beat = 0.5 + 0.5 * Math.sin(TAU * 4 * u);
  const hb = 1 + 0.06 * Math.pow(beat, 3);

  const ribL = 6 * wave(u, 2, -1.1) + 2 * wave(u, 4, 0.3);
  const ribR = -6 * wave(u, 2, -1.6) - 2 * wave(u, 4, 0.8);
  const knot = 1 + 0.05 * wave(u, 4, 0.2);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(500, 1040, { ty: -lift, rotate: rock, sx, sy })}>
          {parts.bodyBotol}
          {parts.lubangBotol}
          <g transform={tf(600, 230, { ty: cork, rotate: corkRot })}>{parts.tutup}</g>
          <g transform={tf(502, 745, { sx: hb, sy: hb })}>{parts.hati}</g>
          {parts.taliMelingkar}
          <g transform={tf(672, 356, { rotate: ribL })}>
            {parts.pitaL}
            {parts.taliL}
          </g>
          <g transform={tf(678, 356, { rotate: ribR })}>
            {parts.pitaR}
            {parts.taliR}
          </g>
          <g transform={tf(676, 357, { sx: knot, sy: knot })}>{parts.ikatan}</g>
        </g>
      </g>
    </Stage>
  );
};
