import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-balon";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const KX = 574;
const KY = 848;

/**
 * Balon hati (8 detik, loop mulus): tiga balon melayang di ujung talinya dan berayun dari
 * simpul pita dengan fase berbeda. Tiap balon ikut memanjang-memendek sedikit (napas) dan
 * berdenyut dari titik ikatnya, pita di bawah mengibas dengan jeda.
 */
export const VALBalon: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const swing = (ph: number, a: number) => a * wave(u, 1, ph) + a * 0.35 * wave(u, 3, ph * 1.7 + 0.8);
  const breathe = (ph: number) => 1 + 0.018 * wave(u, 2, ph);
  const red = { rotate: swing(0.3, 4.5), sy: breathe(0.2), sx: 1 / breathe(0.2) };
  const pinkR = { rotate: swing(2.2, 5.5), sy: breathe(1.6), sx: 1 / breathe(1.6) };
  const pinkL = { rotate: swing(4.1, 5.5), sy: breathe(3.0), sx: 1 / breathe(3.0) };

  const ribR = 7 * wave(u, 2, -1.0) + 2 * wave(u, 4, 0.4);
  const ribL = -7 * wave(u, 2, -1.5) - 2 * wave(u, 4, 0.9);
  const knot = 1 + 0.05 * wave(u, 4, 0.2);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(KX, KY, red)}>
          {parts.taliBalonMerah}
          {parts.balonMerah}
        </g>
        <g transform={tf(KX, KY, pinkR)}>
          {parts.taliPinkR}
          {parts.balonPinkR}
        </g>
        <g transform={tf(KX, KY, pinkL)}>
          {parts.taliPinkL}
          {parts.balonPinkL}
        </g>
        <g transform={tf(585, 850, { rotate: ribR })}>
          {parts.taliR}
          {parts.pitaR}
        </g>
        <g transform={tf(565, 850, { rotate: ribL })}>
          {parts.taliL}
          {parts.pitaL}
        </g>
        <g transform={tf(574, 840, { sx: knot, sy: knot })}>{parts.ikatan}</g>
      </g>
    </Stage>
  );
};
