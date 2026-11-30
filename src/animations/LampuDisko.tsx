import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Pivot } from "../components/Fx";
import { Stage } from "../components/Stage";
import { defs, kids, parts } from "../svg/LampuDisko";
import { TAU, rand, tf, twinkle } from "../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;
const BALL = { cx: 512, cy: 617, r: 370 }; // lingkaran perkiraan bola disko
const SPOTS = 10;

/**
 * Lampu disko (8 detik, loop mulus):
 * 1. Kilau berjalan: sorot putih bergerak kiri-kanan di permukaan bola, dan tiap
 *    ubin menyala sendiri-sendiri secara acak.
 * 2. Bintik cahaya: titik-titik cahaya berputar pelan mengelilingi bola di latar.
 * 3. Halo: cahaya hangat di belakang bola yang berdenyut pelan.
 * Bola tetap diam dengan naik-turun halus.
 */
export const LampuDisko: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const bob = 6 * Math.sin(TAU * u);
  const halo = 0.4 + 0.2 * Math.sin(TAU * 2 * u);
  const sheenX = BALL.cx + 480 * Math.sin(TAU * u);

  const spots = Array.from({ length: SPOTS }, (_, i) => {
    const a = TAU * u + rand(i, 1) * TAU;
    const x = 540 + 470 * Math.cos(a);
    const y = 560 + 330 * Math.sin(a);
    const r = 10 + rand(i, 2) * 16;
    const o = 0.25 + 0.75 * twinkle(u, 2, rand(i, 3));
    return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill="#fff3b0" opacity={o} />;
  });

  return (
    <Stage background={background}>
      {defs}
      <defs>
        <radialGradient id="lampu-halo">
          <stop offset="0" stopColor="#ffe9a6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffe9a6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lampu-sheen">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <clipPath id="lampu-ball">
          <circle cx={BALL.cx} cy={BALL.cy} r={BALL.r} />
        </clipPath>
      </defs>
      <g transform={`translate(0 -45) ${tf(540, 540, { sx: S, sy: S })}`}>
        <circle cx={BALL.cx} cy={BALL.cy} r={470} fill="url(#lampu-halo)" opacity={halo} />
        {spots}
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
