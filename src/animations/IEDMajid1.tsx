import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested } from "../svg/04-ied-majid1";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import { Sparkle } from "./sparkle";
import type { SceneProps } from "../types";

const S = 0.9;
/** Miring horizontal dengan pangkal tetap (untuk rumput yang bergoyang). */
const skew = (cx: number, cy: number, a: number) => `translate(${cx} ${cy}) skewX(${a}) translate(${-cx} ${-cy})`;

/**
 * Masjid dengan dua menara (8 detik, loop mulus): bangunan diam (tidak melayang), bulan sabit
 * di atas kubah mengayun dan bernapas pelan, kilau bintang berkedip di langit dan ujung
 * menara, rumput di kiri dan kanan bergoyang tertiup angin.
 */
export const IEDMajid1: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const moonRot = 6 * wave(u, 2, 0.2);
  const moonBob = 6 * wave(u, 2, 1.0);
  const moonS = 1 + 0.04 * wave(u, 4, 0.6);
  const k = (ph: number) => Math.pow(0.5 + 0.5 * wave(u, 2, ph), 3);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g style={{ isolation: "isolate" }}>
          {nested.towerR}
          {nested.towerL}
          {nested.masjidR}
          {nested.masjidL}
          {nested.masjidMid}
          <g transform={tf(543, 217, { ty: moonBob, rotate: moonRot, sx: moonS, sy: moonS })}>{nested.bulan}</g>
          <g transform={skew(897, 931, 3.2 * wave(u, 2, 0.3))}>{nested.rumputR}</g>
          <g transform={skew(183, 931, -3.2 * wave(u, 2, 1.4))}>{nested.rumputL}</g>
        </g>
        <Sparkle x={120} y={190} k={k(0.0)} size={0.9} />
        <Sparkle x={310} y={110} k={k(1.7)} size={0.7} />
        <Sparkle x={760} y={110} k={k(3.4)} size={0.8} />
        <Sparkle x={955} y={185} k={k(5.1)} size={0.9} />
        <Sparkle x={231} y={290} k={k(2.4)} size={0.55} />
        <Sparkle x={855} y={290} k={k(4.4)} size={0.55} />
      </g>
    </Stage>
  );
};
