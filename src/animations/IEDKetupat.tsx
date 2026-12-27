import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/04-ied-ketupat";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Ketupat (8 detik, loop mulus): ketupat melayang pelan dan bergoyang, keempat ujung daun
 * kelapa berayun dari pangkalnya dengan jeda satu sama lain (tertinggal dari badan), badan
 * bernapas halus.
 */
export const IEDKetupat: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 14 * wave(u, 2, 0.3);
  const rock = 3 * wave(u, 2, 0.9);
  const breathe = 1 + 0.015 * wave(u, 4, 0.4);
  const lag = (ph: number, a: number) => a * wave(u, 2, 0.9 - ph) + 0.25 * a * wave(u, 4, 1.3 - ph);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(537, 557, { ty: hover, rotate: rock })}>
          <g transform={tf(500, 745, { rotate: lag(0.6, 7) })}>{parts.ujungTL}</g>
          <g transform={tf(585, 740, { rotate: lag(1.0, -7) })}>{parts.ujungBR}</g>
          <g transform={tf(555, 345, { rotate: lag(0.5, -7) })}>{parts.ujungTL2}</g>
          <g transform={tf(595, 345, { rotate: lag(0.9, 7) })}>{parts.ujungTR}</g>
          <g transform={tf(537, 557, { sx: breathe, sy: breathe })}>{parts.body}</g>
        </g>
      </g>
    </Stage>
  );
};
