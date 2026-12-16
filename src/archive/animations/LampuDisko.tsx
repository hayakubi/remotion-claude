import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Pivot } from "../../components/Fx";
import { Stage } from "../../components/Stage";
import { defs, kids, parts } from "../../svg/LampuDisko";
import { TAU, rand, tf, twinkle } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;
const BALL = { cx: 512, cy: 617, r: 370 }; // lingkaran perkiraan bola disko

/**
 * Lampu disko (8 detik, loop mulus): bola diam dengan naik-turun halus. Sorot
 * putih berjalan kiri-kanan di permukaan bola, dan tiap ubin menyala sendiri-sendiri.
 */
export const LampuDisko: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const bob = 6 * Math.sin(TAU * u);
  const sheenX = BALL.cx + 480 * Math.sin(TAU * u);

  return (
    <Stage background={background}>
      {defs}
      <defs>
        <radialGradient id="lampu-sheen">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <clipPath id="lampu-ball">
          <circle cx={BALL.cx} cy={BALL.cy} r={BALL.r} />
        </clipPath>
      </defs>
      <g transform={`translate(0 -45) ${tf(540, 540, { sx: S, sy: S })}`}>
        <g transform={`translate(0 ${bob})`}>
          {parts.pengait}
          {kids.bodyLampu.map((el, i) => {
            const b = 1 + 0.5 * Math.pow(Math.max(0, Math.sin(TAU * 2 * u + rand(i, 4) * TAU)), 10);
            return (
              <g key={i} style={{ filter: `brightness(${b})` }}>
                {el}
              </g>
            );
          })}
          <g clipPath="url(#lampu-ball)">
            <circle cx={sheenX} cy={BALL.cy - 60} r={260} fill="url(#lampu-sheen)" />
          </g>
          {kids.sparks.map((el, i) => {
            const s = twinkle(u, 2, i * 0.33);
            return (
              <Pivot key={i} rotate={25 * Math.sin(TAU * (u + i * 0.2))} sx={0.4 + 0.7 * s} sy={0.4 + 0.7 * s} opacity={0.3 + 0.7 * s}>
                {el}
              </Pivot>
            );
          })}
        </g>
      </g>
    </Stage>
  );
};
