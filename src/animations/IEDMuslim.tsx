import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/04-ied-muslim";
import { TAU, tf } from "../utils";
import { wave } from "./lnyMotion";
import { Sparkle } from "./sparkle";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Anak laki-laki berdoa (8 detik, loop mulus): badan bernapas pelan (lengan dan tangan ikut
 * menempel pada badan, tidak bergerak sendiri), kepala mengangguk perlahan dan miring
 * halus, seluruh tubuh bergoyang sedikit dari kaki, kilau bintang berkedip di sekitarnya.
 */
export const IEDMuslim: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 1.8 * wave(u, 1, 0.4);
  const breath = 0.014 * wave(u, 4, 0.0);
  const nod = 3.2 * wave(u, 2, 1.2) + 0.8 * wave(u, 4, 0.3);
  const headLift = -(1030 - 646) * breath * 0.9;
  const k = (ph: number) => Math.pow(0.5 + 0.5 * Math.sin(TAU * 2 * u + ph), 3);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(557, 1030, { rotate: sway })}>
          <g transform={tf(557, 1030, { sx: 1 - breath * 0.5, sy: 1 + breath })}>
            {parts.body_}
            {parts.lenganR}
            {parts.lenganL}
            {parts.leher}
            {parts.tanganR}
            {parts.tanganL}
          </g>
          <g transform={tf(540, 700, { ty: headLift, rotate: nod })}>
            {parts.kupingL}
            {parts.kupingR}
            {parts.face}
            {parts.rambutL}
            {parts.rambutR}
            {parts.rambutMid}
            {parts.peci}
          </g>
        </g>
        <Sparkle x={140} y={300} k={k(0)} size={0.9} />
        <Sparkle x={945} y={250} k={k(2.1)} size={0.8} />
        <Sparkle x={960} y={640} k={k(4.2)} size={0.7} />
        <Sparkle x={110} y={720} k={k(1.1)} size={0.6} />
      </g>
    </Stage>
  );
};
