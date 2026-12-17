import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/01-LNY-kantong";
import { tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Kantong keberuntungan (8 detik, loop mulus): memantul 2 kali per loop seperti karung
 * berisi penuh (squash & stretch, badan sedikit miring saat mendarat), bibir kantong
 * bergoyang dengan jeda, tali pengikat berayun berlapis, motif emas berdenyut dengan bunga
 * yang berputar pelan.
 */
export const LNYKantong: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 2);
  const sq = Math.pow(1 - b, 4);
  const lift = 36 * b;
  const sx = 1 + 0.05 * sq - 0.02 * b;
  const sy = 1 - 0.08 * sq + 0.04 * b;
  const lean = 2.2 * wave(u, 2, 0.5) + 0.8 * wave(u, 1, 0);
  const ruffle = 5 * wave(u, 2, -0.9) + 1.5 * wave(u, 4, 0.3);

  const cordLong = 9 * wave(u, 2, -1.2) + 3 * wave(u, 4, 0.5);
  const cordShort = 8 * wave(u, 2, -1.8) + 3 * wave(u, 4, 1.1);
  const knot = 1 + 0.035 * wave(u, 4, 0.2);

  const outer = 1 + 0.02 * wave(u, 2, 0.1);
  const inner = 1 + 0.035 * wave(u, 2, 0.9);
  const flower = 12 * wave(u, 1, 0.4);
  const flowerScale = 1 + 0.07 * wave(u, 2, -0.5);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(550, 1030, { ty: -lift, rotate: lean, sx, sy })}>
          {parts.bodyKantong}
          <g transform={tf(508, 675, { sx: outer, sy: outer })}>{nested.outerSquare}</g>
          <g transform={tf(508, 675, { sx: inner, sy: inner })}>{nested.innerSquare}</g>
          <g transform={tf(510, 673, { rotate: flower, sx: flowerScale, sy: flowerScale })}>{nested.bunga}</g>
          <g transform={`translate(540 300) skewX(${ruffle}) translate(-540 -300)`}>{parts.atasKantong}</g>
          {nested.ikatanUtama}
          <g transform={tf(638, 300, { sx: knot, sy: knot })}>{nested.buletanIkatan}</g>
          <g transform={tf(630, 310, { rotate: cordShort })}>{nested.taliPendek}</g>
          <g transform={tf(645, 305, { rotate: cordLong })}>{nested.taliPanjang}</g>
        </g>
      </g>
    </Stage>
  );
};
