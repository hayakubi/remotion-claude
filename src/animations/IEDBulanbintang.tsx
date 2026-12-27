import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/04-ied-bulanbintang";
import { TAU, tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Bulan dan bintang gantung (8 detik, loop mulus): keduanya berayun seperti bandul dari
 * ujung tali (hampir searah agar tidak bertabrakan), bulan dan bintang tertinggal sedikit dari talinya
 * (ayunan sekunder), bintang berputar pelan dan berdenyut.
 */
export const IEDBulanbintang: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const swingM = 4.5 * wave(u, 2, 0.2) + 0.9 * wave(u, 4, 1.0);
  const lagM = 2.6 * wave(u, 2, 0.2 - 1.0);
  const swingS = 3.8 * wave(u, 2, 0.2 + 0.7) + 0.9 * wave(u, 4, 1.4);
  const lagS = 2.4 * wave(u, 2, 0.2 + 0.7 - 1.0);
  const spin = 5 * wave(u, 2, 1.6);
  const pulse = 1 + 0.03 * (0.5 + 0.5 * Math.sin(TAU * 4 * u + 0.5));

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(289, 54, { rotate: swingM })}>
          {parts.taliBulan}
          {parts.lingkaranTaliBulan}
          <g transform={tf(289, 480, { rotate: lagM })}>{parts.bulan}</g>
        </g>
        <g transform={tf(842, 54, { rotate: swingS })}>
          {parts.taliBintang}
          {parts.lingkaranTaliBintang}
          <g transform={tf(848, 500, { rotate: lagS })}>
            <g transform={tf(856, 619, { rotate: spin, sx: pulse, sy: pulse })}>{parts.bintang}</g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
