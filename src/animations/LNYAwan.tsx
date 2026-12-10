import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Ornaments } from "../components/Ornaments";
import { LNY_THEMES } from "../backgrounds";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/01-LNY-awan";
import { TAU, tf } from "../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;
const THEME = LNY_THEMES["01-LNY-awan"];

/**
 * Awan emas (8 detik, loop mulus): awan melayang naik-turun pelan dan
 * sedikit membesar-mengecil seperti bernapas.
 */
export const LNYAwan: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const float = 10 * Math.sin(TAU * u);
  const breathe = 1 + 0.015 * Math.sin(TAU * u);

  return (
    <AbsoluteFill style={{ background: background === "transparent" ? "transparent" : background }}>
      {background !== "transparent" && <Ornaments theme={THEME} />}
      <Stage background="transparent">
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={`translate(0 ${float})`}>
          <g transform={tf(540, 540, { sx: breathe, sy: breathe })}>{parts.motifAwan}</g>
        </g>
      </g>
      </Stage>
    </AbsoluteFill>
  );
};
