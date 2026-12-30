import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

import { defs, nested } from "../svg/05-val-panah";

const S = 0.82;

const GRIP = { x: 665, y: 490 };
const rot = (p: { x: number; y: number }, deg: number) => {
  const a = (deg * Math.PI) / 180;
  const dx = p.x - GRIP.x;
  const dy = p.y - GRIP.y;
  return { x: GRIP.x + dx * Math.cos(a) - dy * Math.sin(a), y: GRIP.y + dx * Math.sin(a) + dy * Math.cos(a) };
};

/**
 * Busur dan panah hati (8 detik, loop mulus): panah ditarik ke belakang bersama tali (tali
 * melengkung mengikuti, kedua lengan busur melentur) lalu kembali, busur melayang dan miring
 * pelan, ujung hati berdenyut.
 */
export const VALPanah: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 12 * wave(u, 2, 0.3);
  const tilt = 2 * wave(u, 2, 1.1);
  const draw = 0.5 + 0.5 * wave(u, 2, -1.57);
  const pull = 22 * draw;
  const flex = 1.3 * draw;
  const tip = 1 + 0.07 * Math.max(0, wave(u, 4, 0.4)) ** 2;
  const ox = -0.962 * pull;
  const oy = 0.273 * pull;

  const p0 = rot({ x: 280.21, y: 111.41 }, -flex);
  const p2 = rot({ x: 519.56, y: 970.87 }, flex);
  const mx = 159.64 + ox;
  const my = 627.18 + oy;
  const string =
    `M${p0.x},${p0.y}C${p0.x},${p0.y} ${144.21 + ox},${593.17 + oy} ${mx},${my}` +
    `C${175.07 + ox},${661.19 + oy} ${p2.x},${p2.y} ${p2.x},${p2.y}`;

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(560, 560, { ty: hover, rotate: tilt })}>
          <path
            d={string}
            fill="none"
            stroke="#feb065"
            strokeWidth={19.24}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g transform={tf(0, 0, { tx: ox, ty: oy })}>
            <g id="arrow">
              {nested.arrowTail}
              {nested.arrowWood}
              <g transform={tf(910, 440, { sx: tip, sy: tip })}>{nested.arrowHeart}</g>
            </g>
          </g>
          <g id="busur">
            {nested.busurMid}
            <g transform={tf(GRIP.x, GRIP.y, { rotate: flex })}>{nested.busurB}</g>
            <g transform={tf(GRIP.x, GRIP.y, { rotate: -flex })}>{nested.busurT}</g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
