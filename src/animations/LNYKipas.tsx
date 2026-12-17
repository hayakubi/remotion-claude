import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested } from "../svg/01-LNY-kipas";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const PX = 620;
const PY = 650;

/**
 * Kipas lipat (8 detik, loop mulus): kipas dikibas ke kiri-kanan dari pegangannya, helai
 * kipas melebar dan menyempit sedikit tiap kibasan, rusuk mengikuti dengan jeda, bunga di
 * kipas berdenyut bergantian, dan pita dengan rumbai di bawah berayun tertinggal.
 */
export const LNYKipas: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const fan = 6 * wave(u, 2, 0.4) + 1.2 * wave(u, 4, 1.1);
  const ribs = 6 * wave(u, 2, 0.4 - 0.25) + 1.2 * wave(u, 4, 1.1 - 0.4);
  const open = 1 + 0.03 * wave(u, 2, 0.4 + 1.4);
  const lift = 9 * wave(u, 1, 0.6);
  const body = 2.2 * wave(u, 2, 0.4 - 0.5);

  const tassel = 11 * wave(u, 2, 0.4 - 1.6) + 3 * wave(u, 4, 0.5);
  const bead = 1 + 0.04 * wave(u, 4, 0.2);
  const fR = 1 + 0.08 * wave(u, 2, 0.3);
  const fL = 1 + 0.08 * wave(u, 2, 0.3 + Math.PI);
  const dots = 1 + 0.07 * wave(u, 4, 1.0);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(PX, PY, { ty: -lift, rotate: body })}>
          <g transform={tf(PX, PY, { rotate: ribs })}>{nested.tangkaiKipas}</g>
          <g transform={tf(640, 678, { rotate: tassel })}>
            {nested.pita}
            <g transform={tf(654, 789, { sx: bead, sy: bead })}>{nested.buletaKuning}</g>
          </g>
          {nested.handleKipas}
          <g transform={tf(PX, PY, { rotate: fan, sx: open, sy: open })}>
            {nested.daunKipas}
            <g transform={tf(618, 258, { sx: fR, sy: fR })}>{nested.bungaKanan}</g>
            <g transform={tf(347, 402, { sx: fL, sy: fL })}>{nested.bungaKiri}</g>
            <g transform={tf(524, 390, { sx: dots, sy: dots })}>{nested.buletan}</g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
