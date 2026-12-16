import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, parts } from "../../svg/Pita";
import { TAU, tf } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;
const KNOT = { x: 500, y: 370 };

/**
 * Pita (8 detik, loop mulus): simpul pita bergoyang pelan, kedua ekor pita
 * melambai berlawanan arah, dan lingkaran di simpulnya berdenyut.
 */
export const Pita: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 2 * Math.sin(TAU * u);
  const left = 4 * Math.sin(TAU * u);
  const right = -4 * Math.sin(TAU * u + 1);
  const pulse = 1 + 0.04 * Math.sin(TAU * 2 * u);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(KNOT.x, KNOT.y, { rotate: sway })}>
          <g transform={tf(KNOT.x, KNOT.y, { rotate: left })}>
            {parts.taliPitaKiri}
            {parts.daunPitaKiri}
          </g>
          <g transform={tf(KNOT.x, KNOT.y, { rotate: right })}>
            {parts.taliPitaKanan}
            {parts.daunPitaKanan}
          </g>
          <g transform={tf(KNOT.x, KNOT.y, { sx: pulse, sy: pulse })}>{parts.lingkaranTengahPita}</g>
        </g>
      </g>
    </Stage>
  );
};
