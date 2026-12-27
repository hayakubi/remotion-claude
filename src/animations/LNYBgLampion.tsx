import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FullStage } from "../components/FullStage";
import * as H from "../svg/03-lnybg-lampion_h";
import * as P from "../svg/03-lnybg-lampion_p";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import { Twinkles } from "./lnyBg";
import type { SceneProps } from "../types";

type Lantern = { s: string; x: number; cap: number; fringe: number; ang: number; phase: number };

// s = akhiran id di SVG; cap = sambungan ekor di tutup bawah; fringe = pangkal rumbai.
const LANTERNS_H: Lantern[] = [
  { s: "2", x: 1547.64, cap: 215, fringe: 223, ang: 2, phase: 0.5 },
  { s: "", x: 1734.76, cap: 340, fringe: 351, ang: 1.8, phase: 0.2 },
  { s: "3", x: 181.05, cap: 340, fringe: 351, ang: 1.8, phase: 2.6 },
  { s: "4", x: 368.18, cap: 215, fringe: 223, ang: 2, phase: 2.9 },
];
const LANTERNS_P: Lantern[] = [
  { s: "", x: 925.17, cap: 488, fringe: 502, ang: 1.8, phase: 0.2 },
  { s: "2", x: 734.18, cap: 318, fringe: 330, ang: 2, phase: 0.5 },
  { s: "3", x: 173.53, cap: 478, fringe: 492, ang: 1.8, phase: 2.6 },
  { s: "4", x: 364.52, cap: 312, fringe: 324, ang: 2, phase: 2.9 },
];
const PIVOT_Y = -89.43;

const Scene: React.FC<
  SceneProps & {
    defs: React.ReactNode;
    lanterns: Lantern[];
    nested: object;
    clouds: React.ReactNode[];
    stars: React.ReactElement[];
    portrait?: boolean;
  }
> = ({ background, defs, lanterns, nested, clouds, stars, portrait }) => {
  const u = useCurrentFrame() / useVideoConfig().durationInFrames;
  const bits = nested as Record<string, React.ReactElement>;
  return (
    <FullStage background={background} portrait={portrait}>
      {defs}
      {clouds.map((cloud, i) => (
        <g key={i} transform={`translate(${(i % 2 ? 1 : -1) * 16 * wave(u, 1)} ${7 * wave(u, 2, i * Math.PI)})`}>
          {cloud}
        </g>
      ))}
      <Twinkles items={stars} u={u} />
      {/* Urutan gambar mengikuti urutan di SVG asli. */}
      {lanterns.map((l, index) => {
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

export const LNYBgLampionH: React.FC<SceneProps> = (props) => (
  <Scene
    {...props}
    defs={H.defs}
    nested={H.nested}
    lanterns={[1, 0, 2, 3].map((i) => LANTERNS_H[i])}
    clouds={[H.nested.awanR, H.nested.awanL]}
    stars={H.kids.sparks}
  />
);

export const LNYBgLampionP: React.FC<SceneProps> = (props) => (
  <Scene
    {...props}
    portrait
    defs={P.defs}
    nested={P.nested}
    lanterns={LANTERNS_P}
    clouds={[P.nested.awanRt, P.nested.awanRb, P.nested.awanMid, P.nested.awanLt, P.nested.awanLb]}
    stars={P.kids.stars}
  />
);
