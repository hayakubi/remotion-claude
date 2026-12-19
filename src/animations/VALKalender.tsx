import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-kalender";
import { TAU, tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const SPLASH = [
  { el: parts.splash3, cx: 923, cy: 686, ph: 0.0 },
  { el: parts.splash2, cx: 940, cy: 775, ph: 1.4 },
  { el: parts.splash1, cx: 919, cy: 864, ph: 2.8 },
];

/**
 * Kalender hati (8 detik, loop mulus): lembaran kalender berayun dari cincin penjilidnya
 * seperti digantung (cincin tetap di tempat), hati di tengah berdetak, tiga percikan
 * memancar keluar lalu kembali sambil memudar.
 */
export const VALKalender: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const swing = 3.2 * wave(u, 2, 0.4) + 0.8 * wave(u, 4, 1.2);
  const beat = 0.5 + 0.5 * Math.sin(TAU * 4 * u);
  const pulse = 1 + 0.07 * Math.pow(beat, 4);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        {parts.kaitBack4}
        {parts.kaitBack3}
        {parts.kaitBack2}
        {parts.kaitBack1}
        <g transform={tf(500, 210, { rotate: swing })}>
          {parts.shadowL}
          {parts.shadowB}
          {parts.bodyKalender}
          {parts.lubang4}
          {parts.lubang3}
          {parts.lubang2}
          {parts.lubang1}
          <g transform={tf(485, 640, { sx: pulse, sy: pulse })}>{parts.hati}</g>
        </g>
        {parts.kait4}
        {parts.kait3}
        {parts.kait2}
        {parts.kait1}
        {SPLASH.map((s, i) => {
          const k = 0.5 + 0.5 * Math.sin(TAU * 4 * u + s.ph);
          const dx = s.cx - 780;
          const dy = s.cy - 700;
          const len = Math.hypot(dx, dy) || 1;
          return (
            <g
              key={i}
              opacity={0.45 + 0.55 * k}
              transform={tf(s.cx, s.cy, {
                tx: (dx / len) * 24 * k,
                ty: (dy / len) * 24 * k,
                sx: 0.8 + 0.3 * k,
                sy: 0.8 + 0.3 * k,
              })}
            >
              {s.el}
            </g>
          );
        })}
      </g>
    </Stage>
  );
};
