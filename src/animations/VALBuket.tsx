import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

import { defs, parts, nested } from "../svg/05-val-buket";

const S = 0.82;

/**
 * Buket hati (8 detik, loop mulus): buket melayang pelan dan bergoyang dari bawah, lima tangkai
 * hati meliuk bergantian dari titik ikatnya (tangkai tetap menyatu), ekor pita berayun
 * dengan sedikit tertinggal, loop pita bernapas.
 */
export const VALBuket: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 10 * wave(u, 2, 0.4);
  const tilt = 1.8 * wave(u, 2, 1.1);
  const stem = (k: number) => 3.2 * wave(u, 2, 0.5 + k * 1.1);
  const tailR = 4 * wave(u, 2, 0.3);
  const tailL = -4 * wave(u, 2, 0.3 + 0.8);
  const loop = 1 + 0.03 * wave(u, 2, 0.9);

  const hearts = [parts.hati1, parts.hati2, parts.hati3, parts.hati4, parts.hati5];

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(518, 1050, { ty: hover, rotate: tilt })}>
          {parts.wrapBawah}
          {parts.wrapB}
          {hearts.map((h, i) => (
            <g key={i} transform={tf(518.5, 781, { rotate: stem(i) })}>{h}</g>
          ))}
          {parts.wrapF}
          <g id="pita">
            <g transform={tf(525, 848, { rotate: tailR })}>{nested.taliR}</g>
            <g transform={tf(540, 835, { sx: loop, sy: loop })}>{nested.pitaR}</g>
            <g transform={tf(516, 850, { rotate: tailL })}>{nested.taliL}</g>
            <g transform={tf(500, 835, { sx: loop, sy: loop })}>{nested.pitaL}</g>
            {nested.buletan}
          </g>
        </g>
      </g>
    </Stage>
  );
};
