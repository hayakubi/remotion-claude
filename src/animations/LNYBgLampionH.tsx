import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FullStage } from "../components/FullStage";
import { defs, nested, kids } from "../svg/03-lnybg-lampion_h";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

type Lantern = { s: string; x: number; cap: number; fringe: number; ang: number; phase: number };

// s = akhiran id di SVG; cap = sambungan ekor di tutup bawah; fringe = pangkal rumbai.
const LANTERNS: Lantern[] = [
  { s: "2", x: 1547.64, cap: 215, fringe: 223, ang: 2, phase: 0.5 },
  { s: "", x: 1734.76, cap: 340, fringe: 351, ang: 1.8, phase: 0.2 },
  { s: "3", x: 181.05, cap: 340, fringe: 351, ang: 1.8, phase: 2.6 },
  { s: "4", x: 368.18, cap: 215, fringe: 223, ang: 2, phase: 2.9 },
];
const PIVOT_Y = -89.43;
const STAR_AT = [[1706, 674], [321, 432], [1803, 746], [701, 97], [1610, 392], [1824, 109]];

const bits = nested as Record<string, React.ReactElement>;

export const LNYBgLampionH: React.FC<SceneProps> = ({ background }) => {
  const u = useCurrentFrame() / useVideoConfig().durationInFrames;
  return (
    <FullStage background={background}>
      {defs}
      <g transform={`translate(${-16 * wave(u, 1)} ${7 * wave(u, 2)})`}>{nested.awanR}</g>
      <g transform={`translate(${16 * wave(u, 1)} ${7 * wave(u, 2, Math.PI)})`}>{nested.awanL}</g>
      {kids.sparks.map((spark, i) => {
        const t = wave(u, 3, i * 1.6);
        return (
          <g key={i} opacity={0.62 + 0.38 * t} transform={tf(STAR_AT[i][0], STAR_AT[i][1], { rotate: 25 * wave(u, 2, i), sx: 1 + 0.35 * t, sy: 1 + 0.35 * t })}>
            {spark}
          </g>
        );
      })}
      {/* Urutan gambar mengikuti SVG asli: lampion besar kanan, kecil kanan, besar kiri, kecil kiri. */}
      {[1, 0, 2, 3].map((index) => {
        const l = LANTERNS[index];
        // Penamaan modul: id "x-2" menjadi "x2", "rumbai11-2" menjadi "rumbai112".
        const get = (key: string) => bits[key + l.s];
        const swing = l.ang * wave(u, 2, l.phase);
        const lag = wave(u, 2, l.phase - 1.1);
        return (
          <g key={index} transform={tf(l.x, PIVOT_Y, { rotate: swing })}>
            {get("body")}
            {Array.from({ length: 11 }, (_, k) => {
              const line = get("rumbai" + (11 - k));
              const x = Number((line.props as { x1: string }).x1);
              return (
                <g key={k} transform={tf(x, l.fringe, { rotate: 9 * wave(u, 2, l.phase - 1.1 - (x - l.x) / 40) })}>
                  {line}
                </g>
              );
            })}
            {get("tutupBawah")}
            {get("tutupAtas")}
            {get("iketGantungan")}
            {get("taliGantungan")}
            <g transform={tf(l.x, l.cap, { rotate: 7 * lag })}>
              {get("taliEkor")}
              {get("buletan")}
              {get("rumbaiEkor4")}
              {get("rumbaiEkor3")}
              {get("rumbaiEkor2")}
              {get("rumbaiEkor1")}
            </g>
          </g>
        );
      })}
    </FullStage>
  );
};
