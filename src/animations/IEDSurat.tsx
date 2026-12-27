import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/04-ied-surat";
import { TAU, tf } from "../utils";
import { wave } from "./lnyMotion";
import { Sparkle } from "./sparkle";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Surat undangan berstempel bulan (8 detik, loop mulus): amplop melayang pelan sambil
 * miring bergantian, stempel bulan berdenyut dan berputar halus, kilau bintang berkedip
 * di sekitar amplop.
 */
export const IEDSurat: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 16 * wave(u, 2, 0.3);
  const rock = 2.4 * wave(u, 2, 0.9) + 0.6 * wave(u, 4, 0.2);
  const seal = 1 + 0.05 * (0.5 + 0.5 * Math.sin(TAU * 4 * u + 0.4));
  const k = (ph: number) => Math.pow(0.5 + 0.5 * Math.sin(TAU * 2 * u + ph), 3);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(541, 571, { ty: hover, rotate: rock })}>
          {parts.letter}
          <g transform={tf(549, 639, { rotate: 8 * wave(u, 2, 0.6), sx: seal, sy: seal })}>{parts.bulan}</g>
        </g>
        <Sparkle x={110} y={190} k={k(0)} size={0.9} />
        <Sparkle x={985} y={215} k={k(2.1)} size={0.8} />
        <Sparkle x={945} y={1000} k={k(4.2)} size={0.7} />
      </g>
    </Stage>
  );
};
