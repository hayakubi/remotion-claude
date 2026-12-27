import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FullStage } from "../components/FullStage";
import { defs, kids } from "../svg/03-lnybg-awan2_h";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const RADII = [24.86, 47.25, 68.5, 89.75];
const STAR_AT = [[1513.6, 306.5], [496.5, 170.2], [309.7, 687.8], [1729.8, 626]];

// Tiap busur bergelombang naik-turun: merambat dari busur kecil ke besar, lalu ke rumpun sebelah.
const ripple = (arcs: React.ReactElement[], u: number, offset: number) =>
  arcs.map((arc, i) => {
    const d = (arc.props as { d: string }).d;
    const x = parseFloat(d.slice(1));
    const r = parseFloat(d.split("a")[1]);
    const rank = RADII.findIndex((v) => Math.abs(v - r) < 1);
    const t = wave(u, 4, -rank * 0.85 - (x + r) / 95 - offset);
    return (
      <g key={i} opacity={0.72 + 0.28 * t} transform={`translate(0 ${-5 * t})`}>
        {arc}
      </g>
    );
  });

export const LNYBgAwan2H: React.FC<SceneProps> = ({ background }) => {
  const u = useCurrentFrame() / useVideoConfig().durationInFrames;
  const clouds = [kids.cloudLT, kids.cloudRT, kids.cloudLB, kids.cloudRB];
  const sparks: [React.ReactElement[], number, number, number][] = [
    [kids.spark, 1705.8, 414.5, 0],
    [kids.spark2, 204.6, 511.9, Math.PI],
  ];
  return (
    <FullStage background={background}>
      {defs}
      {clouds.map((arcs, i) => (
        <g key={i} transform={`translate(${(i % 2 ? -1 : 1) * 16 * wave(u, 1, i * 0.8)} 0)`}>
          {ripple(arcs, u, i * 1.4)}
        </g>
      ))}
      {kids.stars.map((star, i) => {
        const t = wave(u, 3, i * 1.7);
        return (
          <g key={i} opacity={0.65 + 0.35 * t} transform={tf(STAR_AT[i][0], STAR_AT[i][1], { rotate: 25 * wave(u, 2, i), sx: 1 + 0.32 * t, sy: 1 + 0.32 * t })}>
            {star}
          </g>
        );
      })}
      {sparks.map(([parts, x, y, ph], i) => {
        const s = 0.95 + 0.22 * wave(u, 3, ph);
        return (
          <g key={i} transform={tf(x, y, { rotate: (i ? -1 : 1) * 30 * wave(u, 2, ph), sx: s, sy: s })}>
            {parts.map((part, k) => (
              <React.Fragment key={k}>{part}</React.Fragment>
            ))}
          </g>
        );
      })}
      {kids.dots.map((dot, i) => (
        <g key={i} transform={`translate(0 ${14 * wave(u, 2, i * 1.3)})`}>
          {dot}
        </g>
      ))}
    </FullStage>
  );
};
