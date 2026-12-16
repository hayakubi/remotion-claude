import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, parts } from "../../svg/Permen";
import { TAU, tf } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Permen (8 detik, loop mulus): permen melayang naik-turun dan berputar pelan,
 * dan kedua pembungkusnya berkibar seperti tertiup angin.
 */
export const Permen: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const bob = 8 * Math.sin(TAU * u);
  const spin = 4 * Math.sin(TAU * u + 0.5);
  const flutter = 6 * Math.sin(TAU * 2 * u);

  return (
    <Stage background={background}>
      {defs}
      <g transform={`translate(0 ${bob}) ${tf(540, 540, { sx: S, sy: S })}`}>
        <g transform={tf(530, 500, { rotate: spin })}>
          <g transform={tf(700, 430, { rotate: -flutter })}>{parts.cepolKanan}</g>
          <g transform={tf(330, 520, { rotate: flutter })}>{parts.cepolKiri}</g>
          {parts.bodyPermen}
        </g>
      </g>
    </Stage>
  );
};
