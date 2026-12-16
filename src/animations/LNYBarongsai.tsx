import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/01-LNY-barongsai";
import { blink, tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Barongsai (8 detik, loop mulus): menari dengan 4 hentakan per loop. Kepala melompat
 * dengan squash & stretch, miring kiri-kanan, telinga mengepak dengan jeda, rahang
 * mengunyah, mata melirik dan berkedip, alis terangkat, topi dan hidung ikut bergoyang.
 */
export const LNYBarongsai: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  // Hentakan tari
  const b = bounce(u, 4); // 0 saat menyentuh tanah, 1 di puncak
  const sq = Math.pow(1 - b, 4); // squash saat mendarat
  const lift = 34 * b;
  const sway = 4.5 * wave(u, 1) + 1.4 * wave(u, 4, 0.8);
  const sx = 1 + 0.035 * sq - 0.014 * b;
  const sy = 1 - 0.055 * sq + 0.03 * b;

  // Bagian dengan gerakan susulan (follow-through)
  const jaw = 0.5 + 0.5 * wave(u, 4, -1.3);
  const earFlap = 8 * wave(u, 4, -1.0) + 3 * wave(u, 1, 0.4);
  const hat = 7 * wave(u, 4, -0.9) + 2 * wave(u, 1, 0.5);
  const hatStretch = 1 + 0.05 * (0.5 + 0.5 * wave(u, 4, -0.6));
  const brow = -10 * (0.5 + 0.5 * wave(u, 4, -1.8));
  const cheek = 1 + 0.06 * b;
  const nose = 1 + 0.03 * wave(u, 4, 0.5);
  const forehead = 1 + 0.05 * (0.5 + 0.5 * wave(u, 4, 0.2));
  const beard = 1.6 * wave(u, 4, -2.0);

  // Mata
  const lookX = 18 * wave(u, 1) + 6 * wave(u, 3, 1.1);
  const lookY = 5 * wave(u, 2, 0.6);
  const lid = blink(u, 3, 0.2, 0.09);
  const eyeY = 1 - 0.93 * lid;

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 1000, { ty: -lift, rotate: sway, sx, sy })}>
          {/* Rahang */}
          <g transform={tf(540, 650, { ty: 22 * jaw, sy: 1 + 0.04 * jaw })}>
            <g transform={tf(540, 780, { rotate: beard })}>{nested.jenggot}</g>
            {nested.mulut}
            <g transform={`translate(0 ${10 * jaw})`}>{nested.lidah}</g>
            {nested.bibir}
            {nested.shadow}
          </g>
          <g transform={tf(158, 563, { sx: cheek, sy: cheek })}>{parts.pipiKiri}</g>
          <g transform={tf(922, 563, { sx: cheek, sy: cheek })}>{parts.pipiKanan}</g>
          <g transform={tf(310, 320, { rotate: earFlap })}>{parts.telingaKiri}</g>
          <g transform={tf(770, 320, { rotate: -earFlap })}>{parts.telingaKanan}</g>
          {parts.baseKepala}
          {parts.kumis}
          {/* Mata kanan */}
          <g transform={tf(761, 493, { sy: eyeY })}>
            {parts.bolaMata}
            <g transform={`translate(${lookX} ${lookY})`}>
              {parts.pupil}
              {parts.highlight}
            </g>
          </g>
          <g transform={`translate(0 ${brow})`}>{parts.buluMataKanan}</g>
          {/* Mata kiri */}
          <g transform={tf(319, 493, { sy: eyeY })}>
            {nested.bolaMata2}
            <g transform={`translate(${lookX} ${lookY})`}>
              {nested.pupil2}
              {nested.highlight2}
            </g>
          </g>
          <g transform={`translate(0 ${brow})`}>{parts.buluMataKiri}</g>
          <g transform={tf(540, 372, { sx: forehead, sy: forehead })}>{parts.lingkaranJidat}</g>
          <g transform={tf(540, 236, { rotate: hat, sy: hatStretch })}>{parts.topi}</g>
          <g transform={tf(540, 545, { sx: nose, sy: nose })}>{parts.hidung}</g>
        </g>
      </g>
    </Stage>
  );
};
