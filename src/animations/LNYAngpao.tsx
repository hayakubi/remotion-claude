import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Ornaments } from "../components/Ornaments";
import { LNY_THEMES } from "../backgrounds";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/01-LNY-angpao";
import { TAU, tf } from "../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;
const THEME = LNY_THEMES["01-LNY-angpao"];

/**
 * Angpao (8 detik, loop mulus): amplop merah miring pelan seperti diayun tangan,
 * dan rumbai pitanya melambai berlawanan arah dengan tilt amplop.
 */
export const LNYAngpao: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const tilt = 1.5 * Math.sin(TAU * u);
  const tail = 5 * Math.sin(TAU * u + 0.7);

  return (
    <AbsoluteFill style={{ background: background === "transparent" ? "transparent" : background }}>
      {background !== "transparent" && <Ornaments theme={THEME} />}
      <Stage background="transparent">
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 600, { rotate: tilt })}>
          {parts.bodyAmplop}
          {parts.motifAmplop}
          <g transform={tf(560, 720, { rotate: tail })}>{nested.rumbai}</g>
          {nested.buletanBawah}
          {nested.taliPita}
          {nested.buletanAtas}
        </g>
      </g>
      </Stage>
    </AbsoluteFill>
  );
};
