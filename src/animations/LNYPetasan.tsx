import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested } from "../svg/01-LNY-petasan";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Petasan gantung (8 detik, loop mulus): digantung dari simpul merah dan berayun seperti
 * pendulum. Tiap selongsong bergoyang sendiri dengan fase berbeda (efek rantai), tali dan
 * manik merah di bawah tertinggal, rumbai mengibas, simpul atas berdenyut.
 */
export const LNYPetasan: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const swing = 6 * wave(u, 1, 0.4) + 1.6 * wave(u, 3, 1.1);
  const stringSway = 2.5 * wave(u, 1, 0.4 - 0.5);
  const rollA = 3.2 * wave(u, 2, -0.6);
  const rollB = 3.2 * wave(u, 2, -0.6 + 1.6);
  const rollC = 3.2 * wave(u, 2, -0.6 + 3.2);
  const rollD = 3.2 * wave(u, 2, -0.6 + 4.8);
  const tail = 8 * wave(u, 2, -1.8);
  const tassel = 11 * wave(u, 4, -1.0) + 3 * wave(u, 2, 0.3);
  const knot = 1 + 0.035 * wave(u, 4, 0.2);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 40, { rotate: swing })}>
          <g transform={tf(540, 270, { sx: knot, sy: knot })}>{nested.pitaPola}</g>
          <g transform={tf(540, 270, { rotate: stringSway })}>{nested.taliPita}</g>
          <g transform={tf(547, 560, { rotate: rollA })}>{nested.kiriAtas}</g>
          <g transform={tf(547, 560, { rotate: rollB })}>{nested.kananAtas}</g>
          <g transform={tf(547, 700, { rotate: rollC })}>{nested.kiriBawah}</g>
          <g transform={tf(547, 700, { rotate: rollD })}>{nested.kananBawah}</g>
          <g transform={tf(547, 860, { rotate: tail })}>
            <g transform={tf(565, 878, { rotate: tassel })}>{nested.rumbai}</g>
            {nested.buletanMerah}
          </g>
        </g>
      </g>
    </Stage>
  );
};
