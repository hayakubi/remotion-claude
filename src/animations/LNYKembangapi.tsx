import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/01-LNY-kembangapi";
import { TAU, tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const OX = 510;
const OY = 470;

type Spark = { el: React.ReactNode; cx: number; cy: number; kind: "star" | "flower" | "drop" | "dot" };

/**
 * Kembang api tangan (8 detik, loop mulus): tangkai bergoyang dipegang, ujung sumbu
 * berkedip, dan 16 percikan memancar keluar dari ujung lalu kembali bergantian. Bintang
 * berputar satu kali per loop, bunga kuning berdenyut, percikan merah memanjang dan
 * memudar.
 */
export const LNYKembangapi: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 3.2 * wave(u, 1, 0.2) + 1.0 * wave(u, 3, 0.9);
  const wick = 1 + 0.18 * wave(u, 4, 0);

  const sparks: Spark[] = [
    { el: parts.sparkBulet2, cx: 772, cy: 215, kind: "dot" },
    { el: parts.sparkBintang4, cx: 465, cy: 144, kind: "star" },
    { el: parts.sparkBintang3, cx: 858, cy: 358, kind: "star" },
    { el: parts.sparkBintang2, cx: 642, cy: 720, kind: "star" },
    { el: parts.sparkBintang1, cx: 219, cy: 577, kind: "star" },
    { el: parts.sparkKuning5, cx: 616, cy: 544, kind: "flower" },
    { el: parts.sparkKuning4, cx: 712, cy: 467, kind: "flower" },
    { el: parts.sparkKuning3, cx: 667, cy: 345, kind: "flower" },
    { el: parts.sparkKuning2, cx: 433, cy: 338, kind: "flower" },
    { el: parts.sparkKuning1, cx: 367, cy: 465, kind: "flower" },
    { el: parts.sparkMerah5, cx: 400, cy: 581, kind: "drop" },
    { el: parts.sparkMerah4, cx: 248, cy: 362, kind: "drop" },
    { el: parts.sparkMerah3, cx: 313, cy: 220, kind: "drop" },
    { el: parts.sparkMerah2, cx: 637, cy: 181, kind: "drop" },
    { el: parts.sparkMerah1, cx: 765, cy: 614, kind: "drop" },
  ];

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(450, 1000, { rotate: sway })}>
          {parts.stick}
          <g transform={tf(533, 435, { sx: wick, sy: wick })}>{parts.sparkBulet1}</g>
          {sparks.map((s, i) => {
            const ph = i * 0.83;
            const dx = s.cx - OX;
            const dy = s.cy - OY;
            const len = Math.hypot(dx, dy) || 1;
            const k = 0.5 + 0.5 * Math.sin(TAU * 2 * u + ph);
            const out = 30 * k;
            const tx = (dx / len) * out;
            const ty = (dy / len) * out;
            let rotate = 0;
            let scale = 1;
            let opacity = 1;
            if (s.kind === "star") {
              rotate = 360 * u;
              scale = 0.75 + 0.3 * k;
            } else if (s.kind === "flower") {
              rotate = 18 * Math.sin(TAU * u + ph);
              scale = 0.8 + 0.25 * k;
            } else if (s.kind === "drop") {
              scale = 0.85 + 0.2 * k;
              opacity = 0.55 + 0.45 * k;
            } else {
              scale = 0.7 + 0.5 * k;
            }
            return (
              <g key={i} opacity={opacity} transform={tf(s.cx, s.cy, { tx, ty, rotate, sx: scale, sy: scale })}>
                {s.el}
              </g>
            );
          })}
        </g>
      </g>
    </Stage>
  );
};
