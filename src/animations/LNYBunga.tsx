import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Ornaments } from "../components/Ornaments";
import { LNY_THEMES } from "../backgrounds";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/01-LNY-bunga";
import { TAU, tf } from "../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;
const THEME = LNY_THEMES["01-LNY-bunga"];

/**
 * Bunga (8 detik, loop mulus): tiga kepala bunga berputar pelan di pusatnya
 * dengan arah dan fase berbeda, sementara tangkai dan kelopak kecil tetap diam.
 */
export const LNYBunga: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const s1 = 4 * Math.sin(TAU * u);
  const s2 = -4 * Math.sin(TAU * u + 1);
  const s3 = 3 * Math.sin(TAU * u + 2.2);

  return (
    <AbsoluteFill style={{ background: background === "transparent" ? "transparent" : background }}>
      {background !== "transparent" && <Ornaments theme={THEME} />}
      <Stage background="transparent">
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        {parts.tangkaiBuletan1}
        {parts.buletan1}
        {parts.tangkaiBunga1}
        <g transform={tf(314.22, 688.08, { rotate: s1 })}>{parts.bunga1}</g>
        {parts.tangkaiBunga2}
        <g transform={tf(744.17, 760.58, { rotate: s2 })}>{parts.bunga2}</g>
        {parts.tangkaiBunga3}
        <g transform={tf(483.61, 392.55, { rotate: s3 })}>{parts.bunga3}</g>
        {parts.tangkaiBuletan2}
        {parts.buletan2}
        {parts.tangkaiBuletan3}
        {parts.buletan3}
        {parts.tangkaiBuletan4}
        {parts.buletan4}
        {parts.buletan5}
        {parts.batangUtama}
      </g>
      </Stage>
    </AbsoluteFill>
  );
};
