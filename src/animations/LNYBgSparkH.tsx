import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FullStage } from "../components/FullStage";
import { defs, kids } from "../svg/03-lnybg-spark_h";
import { tf, TAU } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const CX = 960;
const CY = 537;
const STAR_AT = [[1285.3, 116.4], [1644.1, 854.6], [1698.8, 711.5], [608.6, 126.9]];
const DOT_AT = [[1778.6, 551.5], [173.5, 602.7], [399.3, 318], [1381.5, 954.3]];

type Props = { x1?: string; y1?: string; x2?: string; y2?: string; x?: string; y?: string; points?: string; transform?: string; style?: React.CSSProperties };

// Titik tengah satu garis sinar.
const mid = (el: React.ReactElement): [number, number] => {
  const p = el.props as Props;
  const n = p.points ? p.points.split(/[ ,]+/).map(Number) : [p.x1, p.y1, p.x2, p.y2].map(Number);
  const xs = n.filter((_, i) => i % 2 === 0);
  const ys = n.filter((_, i) => i % 2 === 1);
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
};

export const LNYBgSparkH: React.FC<SceneProps> = ({ background }) => {
  const u = useCurrentFrame() / useVideoConfig().durationInFrames;
  const borders = [kids.borderLT, kids.borderRT, kids.borderRB, kids.borderLB];
  return (
    <FullStage background={background}>
      {defs}
      {/* Ledakan sinar: gelombang merambat dari pusat ke luar, sambil berputar mengelilingi teks. */}
      {kids.bigSpark.map((ray, i) => {
        const [x, y] = mid(ray);
        const dist = Math.hypot(x - CX, y - CY) || 1;
        const angle = Math.atan2(y - CY, x - CX);
        const t = wave(u, 4, -dist / 55 + 2 * angle);
        const push = 11 * t;
        return (
          <g key={i} opacity={0.68 + 0.32 * t} transform={`translate(${((x - CX) / dist) * push} ${((y - CY) / dist) * push})`}>
            {ray}
          </g>
        );
      })}
      {/* Bingkai sudut diam; kotak-kotaknya menyala bergantian. */}
      {borders.map((border, b) => (
        <g key={b}>
          {border.map((el, i) => {
            if (el.type !== "rect") return <React.Fragment key={i}>{el}</React.Fragment>;
            const p = el.props as Props;
            const glint = Math.max(0, Math.sin(TAU * (3 * u) - i * 0.55 - b * 1.57)) ** 3;
            return React.cloneElement(el as React.ReactElement<Props>, {
              key: i,
              style: { ...p.style, fill: "#d8a959", fillOpacity: 0.85 * glint },
            });
          })}
        </g>
      ))}
      {kids.stars.map((star, i) => {
        const t = wave(u, 3, i * 1.8);
        return (
          <g key={i} opacity={0.65 + 0.35 * t} transform={tf(STAR_AT[i][0], STAR_AT[i][1], { rotate: 25 * wave(u, 2, i), sx: 1 + 0.35 * t, sy: 1 + 0.35 * t })}>
            {star}
          </g>
        );
      })}
      {kids.dots.map((dot, i) => {
        const s = 1 + 0.3 * wave(u, 3, i * 2.1);
        return (
          <g key={i} transform={tf(DOT_AT[i][0], DOT_AT[i][1], { ty: 14 * wave(u, 2, i * 1.5), sx: s, sy: s })}>
            {dot}
          </g>
        );
      })}
    </FullStage>
  );
};
