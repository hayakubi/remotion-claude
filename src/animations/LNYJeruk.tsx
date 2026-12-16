import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/01-LNY-jeruk";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Jeruk mandarin (8 detik, loop mulus): dua jeruk memantul seperti jeli secara bergantian
 * (squash & stretch), daun bergetar dengan fase berbeda dari pangkalnya, bunga putih
 * mekar-mengatup sambil berputar, dan seluruh dahan melayang pelan.
 */
export const LNYJeruk: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const bob = 14 * wave(u, 1, 0.6) + 4 * wave(u, 2, 1.1);
  const sway = 1.6 * wave(u, 1, 1.0);

  const wl = wave(u, 2, 0);
  const wr = wave(u, 2, Math.PI);
  const leftSx = 1 + 0.03 * wl;
  const leftSy = 1 - 0.035 * wl;
  const rightSx = 1 + 0.03 * wr;
  const rightSy = 1 - 0.035 * wr;

  const leaf1 = 7 * wave(u, 2, 0.0) + 2 * wave(u, 4, 0.5);
  const leaf2 = 7 * wave(u, 2, 1.3) + 2 * wave(u, 4, 1.8);
  const leaf3 = 8 * wave(u, 2, 2.6) + 2 * wave(u, 4, 0.9);
  const leaf4 = 8 * wave(u, 2, 3.9) + 2 * wave(u, 4, 2.2);
  const bloomRot = 9 * wave(u, 1, 0.4);
  const bloom = 1 + 0.06 * wave(u, 2, 0.2);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 960, { ty: bob, rotate: sway })}>
          <g transform={tf(410, 950, { sx: leftSx, sy: leftSy })}>{parts.jerukKiri}</g>
          <g transform={tf(726, 930, { sx: rightSx, sy: rightSy })}>{parts.jerukKanan}</g>
          <g transform={tf(500, 500, { rotate: leaf4 })}>{parts.daun4}</g>
          <g transform={tf(413, 395, { rotate: leaf3 })}>{parts.daun3}</g>
          <g transform={tf(400, 410, { rotate: leaf2 })}>{parts.daun2}</g>
          <g transform={tf(410, 480, { rotate: leaf1 })}>{parts.daun1}</g>
          {parts.tangkaiUtama}
          {parts.tangkaiKecil}
          <g transform={tf(459, 491, { rotate: bloomRot, sx: bloom, sy: bloom })}>{parts.bunga}</g>
        </g>
      </g>
    </Stage>
  );
};
