import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/01-LNY-kambing2";
import { tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Kambing (badan penuh, 8 detik, loop mulus): melompat riang 4 kali per loop. Kaki depan
 * terjulur dan kaki belakang menekuk saat di udara, badan squash & stretch saat mendarat,
 * ekor mengibas, kepala mengangguk, telinga dan tanduk mengayun, lonceng dan rumbai
 * berayun berlapis, pelana punggung dan motif bunganya ikut bergoyang.
 */
export const LNYKambing2: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const b = bounce(u, 4);
  const sq = Math.pow(1 - b, 4);
  const lift = 44 * b;
  const sx = 1 + 0.03 * sq - 0.012 * b;
  const sy = 1 - 0.045 * sq + 0.025 * b;

  const legFront = 14 * b;
  const legBack = -14 * b;
  const tail = 14 * wave(u, 4, 0.3) + 4 * wave(u, 1, 0);
  const nod = 3.5 * wave(u, 4, -0.8) + 1.5 * wave(u, 2, 0.6);
  const earL = -8 * wave(u, 4, -1.4);
  const earR = 8 * wave(u, 4, -1.4 + 0.7);
  const horn = 2.5 * wave(u, 4, -2.0);
  const scarf = 2 * wave(u, 4, -1.2);
  const bell = 9 * wave(u, 4, -1.8) + 2 * wave(u, 2, 0.4);
  const tassel = 9 * wave(u, 4, -2.6);
  const saddle = 2 * wave(u, 4, -1.0);
  const motifSpin = 12 * wave(u, 2, 0.5);
  const motifScale = 1 + 0.06 * wave(u, 4, 0.2);
  const blush = 1 + 0.09 * (0.5 + 0.5 * wave(u, 4, 0.8));
  const nose = 1 + 0.06 * (0.5 + 0.5 * wave(u, 8, 0.3));
  const eyes = -4 * b;

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 1045, { ty: -lift, sx, sy })}>
          {/* Badan dan kaki */}
          <g transform={tf(400, 745, { rotate: legFront })}>{nested.kakiKananDepan}</g>
          <g transform={tf(760, 825, { rotate: legBack })}>{nested.kakiKananBelakang}</g>
          <g transform={tf(885, 570, { rotate: tail })}>{nested.ekor}</g>
          {nested.mainBody}
          <g transform={tf(530, 805, { rotate: legFront })}>{nested.kakiKiriDepan}</g>
          <g transform={tf(860, 730, { rotate: legBack })}>{nested.kakiKiriBelakang}</g>
          <g transform={tf(480, 520, { rotate: scarf })}>{parts.scarf}</g>
          {/* Lonceng dan rumbai */}
          <g transform={tf(312, 596, { rotate: bell })}>
            {nested.taliPita}
            <g transform={tf(327, 705, { rotate: tassel })}>{nested.rumbai}</g>
            {nested.lingkaranKuning}
            {nested.highlightKuning}
          </g>
          {/* Kepala */}
          <g transform={tf(400, 560, { rotate: nod })}>
            <g transform={tf(250, 290, { rotate: earL })}>{nested.telingaKiri}</g>
            <g transform={tf(420, 255, { rotate: horn })}>{nested.tandukKanan}</g>
            <g transform={tf(260, 250, { rotate: -horn })}>{nested.tandukKiri}</g>
            {nested.baseKepala}
            <g transform={tf(266, 460, { sx: nose, sy: nose })}>{nested.hidungMulut}</g>
            <g transform={`translate(0 ${eyes})`}>
              {nested.mata}
              {nested.mata2}
            </g>
            <g transform={tf(146, 441, { sx: blush, sy: blush })}>{nested.blush}</g>
            <g transform={tf(427, 465, { sx: blush, sy: blush })}>{nested.blush2}</g>
            <g transform={tf(480, 300, { rotate: earR })}>{nested.telingaKanan}</g>
          </g>
          {/* Pelana punggung */}
          <g transform={tf(700, 480, { rotate: saddle })}>
            {nested.kain}
            <g transform={tf(705, 638, { rotate: motifSpin, sx: motifScale, sy: motifScale })}>{nested.motifBunga}</g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
