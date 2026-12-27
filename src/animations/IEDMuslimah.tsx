import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/04-ied-muslimah";
import { TAU, tf } from "../utils";
import { wave } from "./lnyMotion";
import { Sparkle } from "./sparkle";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Anak perempuan berhijab berdoa (8 detik, loop mulus): badan bernapas pelan (lengan dan
 * tangan menempel pada badan), kepala berhijab mengangguk perlahan, seluruh tubuh
 * bergoyang sedikit dari bawah, kilau bintang berkedip di sekitarnya.
 */
export const IEDMuslimah: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 1.6 * wave(u, 1, 0.4);
  const breath = 0.012 * wave(u, 4, 0.0);
  const nod = 2.0 * wave(u, 2, 1.2) + 0.5 * wave(u, 4, 0.3);
  const headLift = -(1003 - 640) * breath * 0.9;
  const k = (ph: number) => Math.pow(0.5 + 0.5 * Math.sin(TAU * 2 * u + ph), 3);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(584, 1003, { rotate: sway })}>
          <g transform={tf(584, 1003, { sx: 1 - breath * 0.5, sy: 1 + breath })}>
            {parts.hijabBawahBack}
            {parts.body}
            {parts.hijabBawahFront}
          </g>
          <g transform={tf(560, 650, { ty: headLift, rotate: nod })}>
            {parts.hijabAtas}
            {parts.face}
          </g>
          <g transform={tf(584, 1003, { sx: 1 - breath * 0.5, sy: 1 + breath })}>
            {parts.tanganR}
            {parts.tanganL}
            {parts.lenganL}
            {parts.lenganR}
          </g>
        </g>
        <Sparkle x={110} y={230} k={k(0)} size={0.9} />
        <Sparkle x={960} y={190} k={k(2.1)} size={0.8} />
        <Sparkle x={985} y={620} k={k(4.2)} size={0.7} />
        <Sparkle x={90} y={650} k={k(1.1)} size={0.6} />
      </g>
    </Stage>
  );
};
