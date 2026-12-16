import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, kids, parts } from "../svg/01-LNY-bunga";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Bunga plum (8 detik, loop mulus): seluruh ranting meliuk tertiup angin, tangkai bunga
 * dan kuncup mengayun dengan jeda dari pangkalnya. Tiap bunga mekar-mengatup, kelopaknya
 * berputar pelan, benang sari berputar berlawanan dan putiknya berdenyut.
 */
export const LNYBunga: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const branch = 2.2 * wave(u, 1) + 0.6 * wave(u, 3, 1.0);

  const flower = (k: React.ReactElement[], cx: number, cy: number, ph: number) => {
    const bloom = 1 + 0.045 * wave(u, 2, ph);
    const stamen = 1 + 0.1 * wave(u, 3, ph + 0.9);
    const center = 1 + 0.14 * wave(u, 2, ph + 1.7);
    return (
      <>
        <g transform={tf(cx, cy, { rotate: 6 * wave(u, 1, ph), sx: bloom, sy: bloom })}>{k[0]}</g>
        <g transform={tf(cx, cy, { rotate: -11 * wave(u, 1, ph + 0.7), sx: stamen, sy: stamen })}>
          {k.slice(1, 6).map((e, i) => (
            <React.Fragment key={i}>{e}</React.Fragment>
          ))}
        </g>
        <g transform={tf(cx, cy, { sx: center, sy: center })}>{k[6]}</g>
      </>
    );
  };

  const sway1 = 3.2 * wave(u, 1, -0.8) + 1.2 * wave(u, 2, 0.4);
  const sway2 = -3 * wave(u, 1, -1.2) + 1.2 * wave(u, 2, 1.1);
  const sway3 = 3.5 * wave(u, 1, -1.6) + 1.2 * wave(u, 2, 2.0);
  const bud1 = 4 * wave(u, 1, -0.4) + 1.5 * wave(u, 2, 0.8);
  const bud2 = 5 * wave(u, 1, -1.0) + 1.5 * wave(u, 2, 1.6);
  const bud3 = 5.5 * wave(u, 1, -1.5) + 1.5 * wave(u, 2, 0.2);
  const bud4 = 6 * wave(u, 1, -2.0) + 2 * wave(u, 2, 2.2);
  const tip = 1 + 0.07 * wave(u, 2, 0.8);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(310, 1020, { rotate: branch })}>
          <g transform={tf(372, 940, { rotate: bud1 })}>
            {parts.tangkaiBuletan1}
            {parts.buletan1}
          </g>
          <g transform={tf(395, 870, { rotate: sway1 })}>
            {parts.tangkaiBunga1}
            {flower(kids.bunga1, 314.22, 688.08, 0)}
          </g>
          <g transform={tf(487, 748, { rotate: sway2 })}>
            {parts.tangkaiBunga2}
            {flower(kids.bunga2, 744.17, 760.58, 2.1)}
          </g>
          <g transform={tf(555, 665, { rotate: sway3 })}>
            {parts.tangkaiBunga3}
            {flower(kids.bunga3, 483.61, 392.55, 4.0)}
          </g>
          <g transform={tf(625, 557, { rotate: bud2 })}>
            {parts.tangkaiBuletan2}
            {parts.buletan2}
          </g>
          <g transform={tf(665, 358, { rotate: bud3 })}>
            {parts.tangkaiBuletan3}
            {parts.buletan3}
          </g>
          <g transform={tf(745, 262, { rotate: bud4 })}>
            {parts.tangkaiBuletan4}
            {parts.buletan4}
          </g>
          <g transform={tf(758, 79, { sx: tip, sy: tip })}>{parts.buletan5}</g>
          {parts.batangUtama}
        </g>
      </g>
    </Stage>
  );
};
