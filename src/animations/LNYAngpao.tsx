import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/01-LNY-angpao";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Angpao (8 detik, loop mulus): amplop melayang dan berayun seperti dipegang angin.
 * Badan amplop mengayun dan bernapas, simpul emas berputar pelan, tali dan rumbai
 * berayun dengan jeda berlapis (pendulum ganda).
 */
export const LNYAngpao: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  // Badan amplop
  const swing = 4 * wave(u, 1) + 1.2 * wave(u, 2, 0.9);
  const bobY = 18 * wave(u, 1, 0.8) + 6 * wave(u, 2, -0.4);
  const bobX = 10 * wave(u, 1, 1.9);
  const breathe = 1 + 0.012 * wave(u, 2, 0.3);

  // Simpul dan tali
  const knotSpin = 7 * wave(u, 2, 0.3);
  const knotScale = 1 + 0.025 * wave(u, 2, -0.7);
  const cord = -7 * wave(u, 1, -0.9) + 2 * wave(u, 3, 0.4) - 2.5 * wave(u, 1, 0);
  const tassel = 10 * wave(u, 2, -1.6) + 3 * wave(u, 1, 0.5);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(520, 40, { tx: bobX, ty: bobY, rotate: swing })}>
          <g transform={tf(520, 520, { sx: breathe, sy: breathe })}>
            {parts.bodyAmplop}
            <g transform={tf(539, 520, { rotate: knotSpin, sx: knotScale, sy: knotScale })}>{parts.motifAmplop}</g>
            <g transform={tf(505, 340, { rotate: cord })}>
              <g transform={tf(572, 712, { rotate: tassel })}>{nested.rumbai}</g>
              {nested.buletanBawah}
              {nested.taliPita}
              {nested.buletanAtas}
            </g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
