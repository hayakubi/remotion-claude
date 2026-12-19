import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-beruang";
import { TAU, tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Beruang memeluk hati (8 detik, loop mulus): melompat kecil 2 kali per loop dengan squash
 * & stretch, kepala menggeleng mengikuti lompatan, telinga mengepak dengan jeda, hati dalam
 * pelukan berdenyut seperti detak jantung (tangan ikut mengembang), dua hati kecil di
 * samping melayang naik-turun sambil berputar.
 */
export const VALBeruang: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 2);
  const sq = Math.pow(1 - b, 4);
  const lift = 30 * b;
  const sx = 1 + 0.045 * sq - 0.015 * b;
  const sy = 1 - 0.065 * sq + 0.03 * b;

  const head = 4.5 * wave(u, 1, 0.3) + 1.2 * wave(u, 2, 1.1);
  const earR = -9 * wave(u, 2, -1.0);
  const earL = 9 * wave(u, 2, -1.0 + 0.8);
  const beat = 0.5 + 0.5 * Math.sin(TAU * 4 * u);
  const hb = 1 + 0.035 * Math.pow(beat, 3);
  const arm = 3 * wave(u, 2, 0.8);

  const hr = (ph: number) => ({
    ty: -16 * wave(u, 1, ph),
    rotate: 12 * wave(u, 1, ph + 1.1),
    sx: 1 + 0.12 * wave(u, 2, ph + 0.5),
    sy: 1 + 0.12 * wave(u, 2, ph + 0.5),
  });

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(570, 1000, { ty: -lift, sx, sy })}>
          {parts.body}
          <g transform={tf(560, 560, { rotate: head })}>
            <g transform={tf(700, 240, { rotate: earR })}>{parts.earR}</g>
            <g transform={tf(340, 330, { rotate: earL })}>{parts.earL}</g>
            {parts.baseHead}
            {parts.face}
          </g>
          <g transform={tf(570, 760, { sx: hb, sy: hb })}>
            {parts.heart}
            <g transform={tf(448, 740, { rotate: -arm })}>{parts.handL}</g>
            <g transform={tf(721, 700, { rotate: arm })}>{parts.handR}</g>
          </g>
          {parts.pawL}
          {parts.pawR}
        </g>
        <g transform={tf(957, 442, hr(0.4))}>{parts.hatiR}</g>
        <g transform={tf(143, 552, hr(2.6))}>{parts.hatiL}</g>
      </g>
    </Stage>
  );
};
