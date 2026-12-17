import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/01-LNY-lampion";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Lampion merah (8 detik, loop mulus): tergantung dan berayun seperti pendulum, badan
 * lampion menggembung mengikuti ayunan, cahaya hangat di dalamnya berdenyut seperti nyala
 * lilin, simpul pita dan rumbai di bawah berayun tertinggal dengan jeda.
 */
export const LNYLampion: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const swing = 7 * wave(u, 1, 0.3) + 2 * wave(u, 3, 1.0);
  const bodySway = 1.5 * wave(u, 1, 0.3 - 0.6);
  const breathe = 1 + 0.018 * wave(u, 2, 0.5);
  const knotSwing = 7 * wave(u, 2, -1.2) + 2.5 * wave(u, 4, 0.4);
  const tassel = 11 * wave(u, 2, -2.1) + 3 * wave(u, 4, 1.2);
  const knotPulse = 1 + 0.04 * wave(u, 2, 0.2);
  const glow = 0.22 + 0.16 * (0.5 + 0.5 * wave(u, 2, 0.4)) + 0.04 * wave(u, 6, 1.0);
  const loop = 1 + 0.06 * wave(u, 4, 0.6);

  return (
    <Stage background={background}>
      {defs}
      <defs>
        <radialGradient id="lampion-glow">
          <stop offset="0" stopColor="#FFD76A" stopOpacity="1" />
          <stop offset="1" stopColor="#FFD76A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(543, 30, { rotate: swing })}>
          <g transform={tf(539, 668, { rotate: knotSwing })}>
            {nested.taliUjungAtas}
            <g transform={tf(540, 800, { sx: knotPulse, sy: knotPulse })}>
              {nested.kanan}
              {nested.kiri}
              {nested.atas}
              {nested.bawah}
            </g>
            {nested.taliUjungBawah}
            <g transform={tf(540, 912, { rotate: tassel })}>{nested.rumbai}</g>
            <g transform={tf(540, 909, { sx: loop, sy: loop })}>{nested.lingkaran}</g>
          </g>
          <g transform={tf(541, 419, { rotate: bodySway, sx: breathe, sy: 1 })}>
            {parts.bodyLampion}
            <circle cx={541} cy={419} r={200} fill="url(#lampion-glow)" opacity={glow} />
          </g>
          {parts.taliAtas}
          {parts.tutupKuningBawah}
          {parts.tutupKuningAtas}
        </g>
      </g>
    </Stage>
  );
};
