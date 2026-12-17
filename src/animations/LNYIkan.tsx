import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { clipClass, defs, kids, nested, parts } from "../svg/01-LNY-ikan";
import { blink, tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Ikan koi (8 detik, loop mulus): berenang dengan gerakan menggeliat. Ekor mengibas
 * dua kali per loop dengan sirip atas dan bawah yang tertinggal, badan meliuk, sirip dada
 * dan sirip punggung mengepak, insang dan mulut membuka-menutup, sisik berkilau
 * bergantian, mata melirik dan berkedip.
 */
export const LNYIkan: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const dx = 16 * wave(u, 1, 0.3);
  const dy = 14 * wave(u, 2, 1.4) + 8 * wave(u, 1, 0.9);
  const yaw = 3.5 * wave(u, 2, 0.5) + 1.2 * wave(u, 1, 0);
  const tail = 15 * wave(u, 2, -0.6);
  const tailTop = 7 * wave(u, 2, -1.5);
  const tailBottom = 7 * wave(u, 2, -2.1);
  const dorsal = 6 * wave(u, 2, -1.0) + 2 * wave(u, 4, 0.3);
  const finFront = 11 * wave(u, 4, 0.4);
  const finBack = 9 * wave(u, 4, 1.4);
  const mouth = 7 * wave(u, 4, 0);
  const gill = 4 * wave(u, 4, 1.0);
  const lid = blink(u, 2, 0.3, 0.06);
  const lookX = 5 * wave(u, 1, 0.8);
  const lookY = 3 * wave(u, 2, 0.2);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={`translate(${dx} ${dy})`}>
          <g transform={tf(430, 505, { rotate: yaw })}>
            <g transform={tf(785, 520, { rotate: tail })}>
              <g transform={tf(790, 540, { rotate: tailBottom })}>{parts.siripEkorBawah}</g>
              <g transform={tf(790, 510, { rotate: tailTop })}>{parts.siripEkorAtas}</g>
            </g>
            <g transform={tf(520, 390, { rotate: dorsal })}>{parts.siripKepala}</g>
            <g transform={tf(385, 665, { rotate: finFront })}>{parts.siripBawahDepan}</g>
            <g transform={tf(580, 740, { rotate: finBack })}>{parts.siripBawahBelakang}</g>
            {/* Pembungkus ber-clip dipertahankan: mulut dan insang tetap terpotong mengikuti bentuk badan. */}
            <g className={clipClass.body}>
              {nested.baseBody}
              <g transform={tf(130, 335, { rotate: mouth })}>{nested.mulut}</g>
              <g transform={`translate(${gill} 0)`}>{nested.insang}</g>
            </g>
            <g transform={tf(245, 383, { sy: 1 - 0.92 * lid })}>
              {nested.bolaMata}
              <g transform={`translate(${lookX} ${lookY})`}>{nested.pupil}</g>
            </g>
            <g className={clipClass.body}>
              {kids.sisik.map((e, i) => (
                <g key={i} transform={tf(500, 580, { tx: 3 * wave(u, 2, i * 1.3), sx: 1 + 0.015 * wave(u, 2, i * 1.3 + 1), sy: 1 + 0.015 * wave(u, 2, i * 1.3 + 1) })}>
                  {e}
                </g>
              ))}
            </g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
