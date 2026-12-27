import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FullStage } from "../components/FullStage";
import * as H from "../svg/03-lnybg-spark_h";
import * as P from "../svg/03-lnybg-spark_p";
import { TAU } from "../utils";
import { wave } from "./lnyMotion";
import { Dots, Twinkles } from "./lnyBg";
import type { SceneProps } from "../types";

type Attrs = { x1?: string; y1?: string; x2?: string; y2?: string; points?: string; style?: React.CSSProperties };

// Titik tengah satu garis sinar.
const mid = (el: React.ReactElement): [number, number] => {
  const p = el.props as Attrs;
  const n = p.points ? p.points.split(/[ ,]+/).map(Number) : [p.x1, p.y1, p.x2, p.y2].map(Number);
  const xs = n.filter((_, i) => i % 2 === 0);
  const ys = n.filter((_, i) => i % 2 === 1);
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
};

const Scene: React.FC<SceneProps & { art: typeof H | typeof P; cx: number; cy: number; portrait?: boolean }> = ({
  background,
  art,
  cx,
  cy,
  portrait,
}) => {
  const u = useCurrentFrame() / useVideoConfig().durationInFrames;
  const { borderLT, borderRT, borderRB, borderLB, bigSpark, stars, dots } = art.kids;
  return (
    <FullStage background={background} portrait={portrait}>
      {art.defs}
      {/* Sinar bernapas pelan: satu gelombang lembut dari pusat ke luar. */}
      {bigSpark.map((ray, i) => {
        const [x, y] = mid(ray);
        const dist = Math.hypot(x - cx, y - cy) || 1;
        const t = wave(u, 1, -dist / 220);
        const push = 4 * t;
        return (
          <g key={i} opacity={0.85 + 0.15 * t} transform={`translate(${((x - cx) / dist) * push} ${((y - cy) / dist) * push})`}>
            {ray}
          </g>
        );
      })}
      {/* Bingkai sudut diam; kotaknya terisi samar bergantian. */}
      {[borderLT, borderRT, borderRB, borderLB].map((border, b) => (
        <g key={b}>
          {border.map((el, i) => {
            if (el.type !== "rect") return <React.Fragment key={i}>{el}</React.Fragment>;
            const p = el.props as Attrs;
            const glint = Math.max(0, Math.sin(TAU * u - i * 0.4 - b * 1.57)) ** 2;
            return React.cloneElement(el as React.ReactElement<Attrs>, {
              key: i,
              style: { ...p.style, fill: "#d8a959", fillOpacity: 0.35 * glint },
            });
          })}
        </g>
      ))}
      <Twinkles items={stars} u={u} />
      <Dots items={dots} u={u} />
    </FullStage>
  );
};

export const LNYBgSparkH: React.FC<SceneProps> = (props) => <Scene {...props} art={H} cx={960} cy={537} />;

export const LNYBgSparkP: React.FC<SceneProps> = (props) => <Scene {...props} portrait art={P} cx={542.6} cy={960} />;
