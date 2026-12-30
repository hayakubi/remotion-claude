import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

import { defs, nested, parts } from "../svg/05-val-burung";

const S = 0.9;

/**
 * Sepasang burung hati (8 detik, loop mulus): masing-masing melayang bergantian dan miring tipis,
 * sayap mengepak 4 kali dari pangkalnya, burung saling menjauh-mendekat pelan (paruh tidak
 * tumpang tindih), hati di atas melayang, berputar tipis, dan berdenyut.
 */
export const VALBurung: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hoverR = 10 * wave(u, 2, 0.3);
  const hoverP = 10 * wave(u, 2, 0.3 + Math.PI);
  const tiltR = 2.2 * wave(u, 2, 1.0);
  const tiltP = -2.2 * wave(u, 2, 1.0);
  const apart = 7 * (0.5 - 0.5 * wave(u, 2, 0.3 + 1.57));
  const flapR = 9 * wave(u, 4, 0);
  const flapP = -9 * wave(u, 4, 0.8);
  const heartY = 12 * wave(u, 2, 1.2);
  const heartRot = 3 * wave(u, 2, 0.1);
  const beat = 1 + 0.06 * Math.max(0, wave(u, 4, 0.5)) ** 2;

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(544, 285, { ty: heartY, rotate: heartRot, sx: beat, sy: beat })}>{parts.hati}</g>
        <g transform={tf(790, 600, { tx: apart, ty: hoverR, rotate: tiltR })}>
          <g id="burung-red">
            {nested.body}
            <g transform={tf(800, 600, { rotate: flapR })}>{nested.sayap}</g>
            {nested.paruh}
            {nested.mata}
          </g>
        </g>
        <g transform={tf(300, 620, { tx: -apart, ty: hoverP, rotate: tiltP })}>
          <g id="burung-pink">
            {nested.paruh2}
            {nested.body2}
            <g transform={tf(330, 640, { rotate: flapP })}>{nested.sayap2}</g>
            {nested.mata2}
          </g>
        </g>
      </g>
    </Stage>
  );
};
