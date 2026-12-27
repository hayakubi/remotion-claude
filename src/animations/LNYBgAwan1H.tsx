import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FullStage } from "../components/FullStage";
import { defs, nested, kids } from "../svg/03-lnybg-awan1_h";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

// Awan sudut: [elemen, pusat x, pusat y, arah geser x, fase]
const CLOUDS: [React.ReactNode, number, number, number, number][] = [
  [nested.awanLT, 235, 160, 1, 0],
  [nested.awanRT, 1595, 210, -1, 1.6],
  [nested.awanLB, 225, 915, 1, 3.1],
  [nested.awanRB, 1700, 865, -1, 4.6],
];
const STAR_AT = [[1366, 125], [150, 559], [424, 126], [1413, 182], [394, 965], [1454, 963]];
const DOT_AT = [[348, 363], [1741, 477]];

export const LNYBgAwan1H: React.FC<SceneProps> = ({ background }) => {
  const u = useCurrentFrame() / useVideoConfig().durationInFrames;
  return (
    <FullStage background={background}>
      {defs}
      {CLOUDS.map(([el, x, y, dir, ph], i) => {
        const s = 1 + 0.035 * wave(u, 2, ph + 1.2);
        return (
          <g key={i} transform={tf(x, y, { tx: dir * 22 * wave(u, 1, ph), ty: 8 * wave(u, 2, ph), sx: s, sy: s })}>
            {el}
          </g>
        );
      })}
      {kids.stars.map((star, i) => {
        const [x, y] = STAR_AT[i];
        const t = wave(u, 3, i * 1.9);
        return (
          <g key={i} opacity={0.65 + 0.35 * t} transform={tf(x, y, { rotate: 20 * wave(u, 2, i), sx: 1 + 0.3 * t, sy: 1 + 0.3 * t })}>
            {star}
          </g>
        );
      })}
      {kids.dots.map((dot, i) => (
        <g key={i} transform={tf(DOT_AT[i][0], DOT_AT[i][1], { ty: 16 * wave(u, 2, i * 2.5), tx: 8 * wave(u, 1, i * 2.5) })}>
          {dot}
        </g>
      ))}
      <g transform={tf(1671, 649, { rotate: 14 * wave(u, 2), sx: 1 + 0.25 * wave(u, 4), sy: 1 + 0.25 * wave(u, 4) })}>
        {nested.spark}
      </g>
    </FullStage>
  );
};
