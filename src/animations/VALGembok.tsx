import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

import { defs, parts, kids } from "../svg/05-val-gembok";

const S = 0.88;

/**
 * Gembok hati (8 detik, loop mulus): gembok melayang pelan dan miring dari dasar, gagang naik
 * sedikit dan miring dari engsel kaki kanan lalu menutup kembali (klik), kilau hati
 * berkedip bergantian, hati berdenyut tipis.
 */
export const VALGembok: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 12 * wave(u, 2, 0.4);
  const tilt = 2.4 * wave(u, 2, 1.1);
  const open = 0.5 + 0.5 * wave(u, 2, -1.57);
  const lift = 9 * open;
  const hinge = -1.6 * open;
  const beat = 1 + 0.015 * Math.max(0, wave(u, 4, 0)) ** 2;
  const glint = (i: number) => 0.72 + 0.28 * wave(u, 2, i * 2.1);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 1030, { ty: hover, rotate: tilt })}>
          <g transform={tf(540, 650, { sx: beat, sy: beat })}>
            <g transform={tf(740, 470, { ty: -lift, rotate: hinge })}>
              {parts.gembokKuning}
              {parts.highlightKuning}
            </g>
            {parts.gembokHati}
            <g id="highlight-hati">
              {kids.highlightHati.map((k, i) => (
                <g key={i} opacity={glint(i)}>{k}</g>
              ))}
            </g>
            {parts.lubangGembok}
          </g>
        </g>
      </g>
    </Stage>
  );
};
