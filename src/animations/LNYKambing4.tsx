import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested } from "../svg/01-LNY-kambing4";
import { tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Kambing berselendang (8 detik, loop mulus): melonjak 2 kali per loop dengan kepala
 * menoleh. Ujung selendang berkibar dengan jeda berlapis (bagian belakang dan depan
 * berlawanan fase), telinga dan tanduk mengayun, mata tersenyum terangkat, pipi berdenyut,
 * hidung mengendus, mulut mengunyah.
 */
export const LNYKambing4: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 2);
  const sq = Math.pow(1 - b, 4);
  const lift = 40 * b;
  const sx = 1 + 0.035 * sq - 0.012 * b;
  const sy = 1 - 0.055 * sq + 0.03 * b;
  const tilt = 6 * wave(u, 1, 0.5) + 2 * wave(u, 2, 1.0);

  const earR = -11 * wave(u, 2, -1.0) + 3 * wave(u, 4, 0.4);
  const earL = 11 * wave(u, 2, -1.0 + 0.9) - 3 * wave(u, 4, 0.4);
  const hornR = 3 * wave(u, 2, -1.6);
  const hornL = -3 * wave(u, 2, -1.6);
  const fluff = 5 * wave(u, 2, -0.8);
  const eyes = -5 * b;
  const blush = 1 + 0.1 * (0.5 + 0.5 * wave(u, 2, 0.8));
  const nose = 1 + 0.07 * (0.5 + 0.5 * wave(u, 8, 0.3));
  const chew = 1 + 0.8 * (0.5 + 0.5 * wave(u, 4, -0.5));

  const scarfBack = 7 * wave(u, 2, -1.6) + 3 * wave(u, 4, 0.2);
  const scarfFront = -8 * wave(u, 2, -2.3) + 3 * wave(u, 4, 1.4);
  const scarfMain = 1.8 * wave(u, 2, -1.2);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 1020, { ty: -lift, sx, sy })}>
          <g transform={tf(550, 640, { rotate: tilt })}>
            <g transform={tf(690, 330, { rotate: earR })}>{nested.telingaKanan}</g>
            <g transform={tf(390, 350, { rotate: earL })}>{nested.telingaKiri}</g>
            <g transform={tf(620, 255, { rotate: hornR })}>{nested.tandukKanan}</g>
            <g transform={tf(460, 260, { rotate: hornL })}>{nested.tandukKiri}</g>
            {nested.baseKepala}
            <g transform={`translate(0 ${eyes})`}>
              {nested.mata}
              {nested.mata2}
            </g>
            <g transform={tf(400, 528, { sx: blush, sy: blush })}>{nested.blush}</g>
            <g transform={tf(703, 519, { sx: blush, sy: blush })}>{nested.blush2}</g>
            <g transform={tf(552, 563, { sy: chew })}>{nested.mulut}</g>
            <g transform={tf(555, 535, { sx: nose, sy: nose })}>
              {nested.pinkHidung}
              {nested.hidung}
            </g>
            <g transform={`translate(0 ${fluff})`}>{nested.buluJidat}</g>
          </g>
          <g transform={tf(700, 650, { rotate: scarfBack })}>{nested.backScarf}</g>
          <g transform={tf(640, 700, { rotate: scarfFront })}>{nested.frontScarf}</g>
          <g transform={tf(560, 600, { rotate: scarfMain })}>
            {nested.mainScarf}
            {nested.topLayerScarf}
          </g>
        </g>
      </g>
    </Stage>
  );
};
