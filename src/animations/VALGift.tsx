import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-gift";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Kado hati (8 detik, loop mulus): kado melayang pelan sambil bergoyang, tutup hati selalu
 * menempel pada badan kotak (tanpa celah), pita besar mengepak dari simpulnya, ujung pita
 * mengibas dan simpul berdenyut.
 */
export const VALGift: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 16 * wave(u, 2, 0.3);
  const rock = 2.4 * wave(u, 2, 0.6);

  const bowR = 5 * wave(u, 2, -0.8) + 1.5 * wave(u, 4, 0.3);
  const bowL = -5 * wave(u, 2, -1.2) - 1.5 * wave(u, 4, 0.7);
  const tailR = 7 * wave(u, 2, -1.4);
  const tailL = -7 * wave(u, 2, -1.9);
  const knot = 1 + 0.05 * wave(u, 4, 0.2);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(550, 955, { ty: hover, rotate: rock })}>
          {parts.body}
          <g>
            {parts.tutup}
            <g transform={tf(740, 500, { rotate: tailR })}>{parts.taliR}</g>
            <g transform={tf(600, 470, { rotate: bowR })}>{parts.pitaR}</g>
            <g transform={tf(470, 520, { rotate: tailL })}>{parts.taliL}</g>
            <g transform={tf(600, 470, { rotate: bowL })}>{parts.pitaL}</g>
            <g transform={tf(603, 474, { sx: knot, sy: knot })}>{parts.ikatanPita}</g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
