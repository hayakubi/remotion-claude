import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Ornaments } from "../components/Ornaments";
import { LNY_THEMES } from "../backgrounds";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/01-LNY-barongsai";
import { TAU, tf } from "../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;
const THEME = LNY_THEMES["01-LNY-barongsai"];

/**
 * Barongsai (8 detik, loop mulus): kepala bergoyang pelan, telinganya bergerak
 * berlawanan, bola mata melirik ke kiri-kanan, dan lingkaran di dahi berdenyut.
 */
export const LNYBarongsai: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const sway = 1.5 * Math.sin(TAU * u);
  const ear = 3 * Math.sin(TAU * u + 0.5);
  const look = 6 * Math.sin(TAU * u);
  const pulse = 1 + 0.02 * Math.sin(TAU * 2 * u);

  return (
    <AbsoluteFill style={{ background: background === "transparent" ? "transparent" : background }}>
      {background !== "transparent" && <Ornaments theme={THEME} />}
      <Stage background="transparent">
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 900, { rotate: sway })}>
          {parts.bagianMulut}
          {parts.pipiKiri}
          {parts.pipiKanan}
          <g transform={tf(330, 300, { rotate: ear })}>{parts.telingaKiri}</g>
          <g transform={tf(750, 300, { rotate: -ear })}>{parts.telingaKanan}</g>
          {parts.baseKepala}
          {parts.kumis}
          <g transform={`translate(${look} 0)`}>
            {parts.bolaMata}
            {parts.pupil}
            {parts.highlight}
            {parts.buluMataKanan}
            {parts.mataKiri}
            {parts.buluMataKiri}
          </g>
          <g transform={tf(540, 372, { sx: pulse, sy: pulse })}>{parts.lingkaranJidat}</g>
          {parts.topi}
          {parts.hidung}
        </g>
      </g>
      </Stage>
    </AbsoluteFill>
  );
};
