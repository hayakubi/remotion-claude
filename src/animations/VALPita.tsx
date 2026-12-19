import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-pita";
import { TAU, tf } from "../utils";
import { bounce, wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;
const STAR = "M0,-34 C4,-10 10,-4 34,0 C10,4 4,10 0,34 C-4,10 -10,4 -34,0 C-10,-4 -4,-10 0,-34Z";
const Twinkle: React.FC<{ x: number; y: number; k: number; size?: number; fill?: string }> = ({ x, y, k, size = 1, fill = "#FFFFFF" }) => (
  <path d={STAR} fill={fill} opacity={0.9 * k} transform={`translate(${x} ${y}) rotate(${45 * k}) scale(${size * (0.3 + 0.9 * k)})`} />
);
void bounce; void wave; void TAU; void tf; void Twinkle;

/**
 * Pita (8 detik, loop mulus): pita melayang naik-turun sambil miring pelan, kedua sayap
 * pita mengepak berlawanan arah dari simpul, kedua ekor pita berayun, simpul berdenyut,
 * kilau bintang berkedip.
 */
export const VALPita: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 18 * wave(u, 2, 0.4);
  const tilt = 3.5 * wave(u, 1, 0.3);
  const loopR = 5 * wave(u, 2, 0.0);
  const loopL = -5 * wave(u, 2, 0.0);
  const loopS = 1 + 0.04 * wave(u, 2, 1.0);
  const tailR = 6 * wave(u, 2, 1.2);
  const tailL = -6 * wave(u, 2, 1.2);
  const knot = 1 + 0.07 * Math.pow(0.5 + 0.5 * Math.sin(TAU * 4 * u), 3);
  const k = (ph: number) => Math.pow(0.5 + 0.5 * Math.sin(TAU * 2 * u + ph), 3);
  const P = { x: 538, y: 392 };

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(P.x, P.y, { ty: hover, rotate: tilt })}>
          <g transform={tf(P.x, P.y, { rotate: tailR })}>{parts.taliR}</g>
          <g transform={tf(P.x, P.y, { rotate: loopR, sx: loopS, sy: loopS })}>{parts.pitaR}</g>
          <g transform={tf(P.x, P.y, { rotate: tailL })}>{parts.taliL}</g>
          <g transform={tf(P.x, P.y, { rotate: loopL, sx: loopS, sy: loopS })}>{parts.pitaL}</g>
          <g transform={tf(P.x, P.y, { sx: knot, sy: knot })}>{parts.ikatan}</g>
        </g>
        <Twinkle x={110} y={130} k={k(0)} />
        <Twinkle x={960} y={170} k={k(2.1)} size={0.8} />
        <Twinkle x={560} y={60} k={k(4.2)} size={0.7} />
      </g>
    </Stage>
  );
};
