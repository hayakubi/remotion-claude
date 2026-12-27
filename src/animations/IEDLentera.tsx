import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, kids, parts } from "../svg/04-ied-lentera";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const asList = (x: unknown): React.ReactNode[] => (Array.isArray(x) ? x : []);

/**
 * Lentera gantung (8 detik, loop mulus): lentera berayun seperti bandul dari cantolannya,
 * rumbai di bawah tertinggal dan berayun lebih lebar, ketiga api lilin berkedip dengan
 * fase berbeda.
 */
export const IEDLentera: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const swing = 3.2 * wave(u, 2, 0.3) + 0.8 * wave(u, 4, 1.1);
  const tail = 8 * wave(u, 2, 0.3 - 1.1) + 2 * wave(u, 4, 0.2);

  const flame = (ph: number) => ({
    sx: 1 + 0.05 * wave(u, 8, ph) + 0.03 * wave(u, 4, ph + 1.0),
    sy: 1 + 0.08 * wave(u, 6, ph + 0.5) + 0.04 * wave(u, 4, ph),
    rotate: 4 * wave(u, 4, ph + 0.7) + 2 * wave(u, 8, ph),
  });
  const wax = (list: React.ReactNode[]) => list[0];
  const fl = (list: React.ReactNode[]) => list[1];
  const R = asList(kids.lilinR);
  const L = asList(kids.lilinL);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(541, 60, { rotate: swing })}>
          {parts.backBody}
          <g>
            {wax(R)}
            <g transform={tf(653, 716, flame(0.0))}>{fl(R)}</g>
          </g>
          <g transform={tf(541, 748, { sx: 1 + 0.012 * wave(u, 8, 1.6), sy: 1 + 0.02 * wave(u, 6, 2.1) })}>
            {parts.lilinMid}
          </g>
          <g>
            {wax(L)}
            <g transform={tf(431, 716, flame(3.1))}>{fl(L)}</g>
          </g>
          {parts.body}
          <g transform={tf(543, 885, { rotate: tail })}>{parts.ekor}</g>
          {parts.tutupBawah}
          {parts.tutupAtas}
          {parts.cantolan}
        </g>
      </g>
    </Stage>
  );
};
