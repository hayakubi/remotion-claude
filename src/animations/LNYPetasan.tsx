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
 * pendulum. Urutan layer mengikuti SVG asli (tali, rumbai, manik, simpul, lalu empat
 * selongsong). Tali, selongsong, manik, dan rumbai satu rantai: semuanya ikut berayun dari
 * titik gantung dengan satu sudut jeda yang sama, rumbai hanya menambah kibasan kecil dari
 * manik, sehingga gerakannya sinkron.
 */
export const LNYPetasan: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const swing = 6 * wave(u, 1, 0.4) + 1.2 * wave(u, 3, 1.1);
  // Rantai di bawah simpul tertinggal sedikit di belakang ayunan utama.
  const chain = 2.2 * wave(u, 1, 0.4 - 0.7) + 0.6 * wave(u, 3, 1.1 - 0.9);
  const tassel = 5 * wave(u, 1, 0.4 - 1.5) + 2 * wave(u, 3, 1.1 - 1.8);
  const knot = 1 + 0.03 * wave(u, 3, 0.2);
  const roll = (i: number) => 1.1 * wave(u, 3, 1.1 - 0.9 + i * 1.7);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 40, { rotate: swing })}>
          <g transform={tf(540, 230, { rotate: chain })}>
            {nested.taliPita}
            <g transform={tf(563, 877, { rotate: tassel })}>{nested.rumbai}</g>
            {nested.buletanMerah}
            <g transform={tf(540, 270, { sx: knot, sy: knot })}>{nested.pitaPola}</g>
            <g transform={tf(750, 800, { rotate: roll(3) })}>{nested.kananBawah}</g>
            <g transform={tf(500, 700, { rotate: roll(2) })}>{nested.kiriBawah}</g>
            <g transform={tf(730, 450, { rotate: roll(1) })}>{nested.kananAtas}</g>
            <g transform={tf(480, 440, { rotate: roll(0) })}>{nested.kiriAtas}</g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
