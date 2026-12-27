import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/04-ied-pohon";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Pohon kurma (8 detik, loop mulus): pohon berakar di tanah (tidak melayang), batang
 * meliuk pelan dari pangkalnya, keenam pelepah daun berkibar dari pucuk dengan fase
 * bergiliran seperti tertiup angin.
 */
export const IEDPohon: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 1.4 * wave(u, 1, 0.4) + 0.4 * wave(u, 2, 1.1);
  const leaf = (i: number, a: number) => a * wave(u, 2, i * 0.9) + 0.35 * a * wave(u, 4, i * 1.3 + 0.5);
  const leafPivot = (i: number, a: number) => tf(563, 394, { rotate: leaf(i, a), sx: 1 + 0.012 * wave(u, 4, i * 0.8), sy: 1 + 0.012 * wave(u, 4, i * 0.8) });

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(557, 1030, { rotate: sway })}>
          {parts.batang}
          <g transform={leafPivot(0, 4)}>{parts.daun6}</g>
          <g transform={leafPivot(1, 4.5)}>{parts.daun5}</g>
          <g transform={leafPivot(2, 5)}>{parts.daun4}</g>
          <g transform={leafPivot(3, 5.5)}>{parts.daun3}</g>
          <g transform={leafPivot(4, 5)}>{parts.daun2}</g>
          <g transform={leafPivot(5, 5.5)}>{parts.daun1}</g>
        </g>
      </g>
    </Stage>
  );
};
