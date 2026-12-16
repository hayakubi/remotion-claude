import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/01-LNY-coin";
import { tf } from "../utils";
import { smooth, wave } from "./lnyMotion";
import type { SceneProps } from "./Hourglass";

const S = 0.9;
const CX = 540;
const CY = 560;
const R = 250;

/**
 * Koin (8 detik, loop mulus): koin menggantung dan berputar penuh 2 kali per loop
 * (berhenti sebentar di tiap sisi), ada kilau yang menyapu saat menghadap depan dan
 * bayangan saat miring. Seluruh gantungan berayun, simpul pita mengepak, rumbai berayun.
 */
export const LNYCoin: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  // Putaran: 4 setengah-putaran per loop, tiap putaran diawali jeda (menghadap depan)
  const t = 4 * u;
  const i = Math.floor(t + 1e-9);
  const f = t - i;
  const theta = Math.PI * (i + smooth((f - 0.3) / 0.7));
  const cos = Math.cos(theta);
  const sin = Math.abs(Math.sin(theta));
  const face = Math.abs(cos);

  const hang = 3.5 * wave(u, 1, 0.3) + 0.8 * wave(u, 3, 1.1);
  const bobY = 14 * wave(u, 2, 1.0);
  const ribbonScale = 0.4 + 0.6 * face;
  const tasselScale = 0.55 + 0.45 * face;
  const flapL = 9 * wave(u, 2, 0.2);
  const flapR = -9 * wave(u, 2, 0.2 + 0.9);
  const flapTop = 6 * wave(u, 2, -0.6);
  const tassel = 8 * wave(u, 2, -1.2) + 3 * wave(u, 1, 0.8);
  const skirt = 7 * wave(u, 4, -0.4);

  // Kilau menyapu di fase jeda
  const sweep = smooth(f / 0.3);
  const shineOpacity = f < 0.3 ? Math.sin(Math.PI * sweep) * 0.5 : 0;
  const shineX = -150 + 700 * sweep;

  return (
    <Stage background={background}>
      {defs}
      <defs>
        <clipPath id="lny-coin-clip">
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
        <linearGradient id="lny-coin-shine" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 70, { ty: bobY, rotate: hang })}>
          {/* Pita atas */}
          <g transform={tf(CX, 300, { sx: ribbonScale })}>
            {nested.taliBawah}
            {nested.ikatanBawah}
            <g transform={tf(555, 203, { rotate: flapR })}>{nested.ikatanKanan}</g>
            <g transform={tf(555, 203, { rotate: flapL })}>{nested.ikatanKiri}</g>
            <g transform={tf(555, 203, { rotate: flapTop })}>{nested.ikatanAtas}</g>
          </g>
          {/* Rumbai bawah */}
          <g transform={tf(537, 800, { rotate: tassel, sx: tasselScale })}>
            {nested.tali}
            <g transform={tf(534, 850, { rotate: skirt })}>{nested.rumbai}</g>
            {nested.buletan}
          </g>
          {/* Sisi koin saat menyamping */}
          {face < 0.55 && (
            <rect
              x={CX - (9 + 11 * sin) * (1 - face) * 1.2}
              y={CY - R}
              width={(18 + 22 * sin) * (1 - face) * 1.2}
              height={2 * R}
              rx={9}
              fill="#E0951C"
            />
          )}
          {/* Koin */}
          <g transform={tf(CX, CY, { sx: cos })}>
            {parts.coin}
            <circle cx={CX} cy={CY} r={R} fill="#7a4a00" opacity={0.3 * (1 - face)} />
            <g clipPath="url(#lny-coin-clip)" opacity={shineOpacity}>
              <rect
                x={shineX}
                y={CY - 400}
                width={110}
                height={800}
                fill="url(#lny-coin-shine)"
                transform={`rotate(24 ${shineX + 55} ${CY})`}
              />
            </g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
