import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/04-ied-unta";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Unta berjalan di tempat (8 detik, loop mulus): keempat kaki melangkah bersilang
 * (kaki depan kanan dengan belakang kiri, bergantian), kaki terangkat saat melangkah maju,
 * badan naik-turun halus mengikuti langkah, kepala mengangguk pelan, telinga bergerak
 * dan ekor mengibas.
 */
export const IEDUnta: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const step = (hip: [number, number], phase: number, amp: number) => {
    const a = amp * wave(u, 4, phase);
    const lift = -9 * Math.max(0, Math.cos(2 * Math.PI * 4 * u + phase));
    return tf(hip[0], hip[1], { rotate: a, ty: lift });
  };
  const bob = 5 * wave(u, 8, 0.6);
  const head = 4 * wave(u, 2, 0.5) + 1 * wave(u, 4, 1.2);
  const earL = 7 * wave(u, 4, 0.4);
  const earR = -9 * wave(u, 4, 1.6);
  const tail = 10 * wave(u, 4, 0.0 - 0.9) + 3 * wave(u, 2, 0.8);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(885, 520, { ty: bob, rotate: tail })}>{parts.ekor}</g>
        <g transform={step([370, 700], 0, 8)}>{parts.legFR}</g>
        <g transform={step([720, 700], Math.PI, 8)}>{parts.legBR}</g>
        <g transform={tf(540, 825, { ty: bob })}>{parts.bodyLeher}</g>
        <g transform={step([480, 700], Math.PI, 8)}>{parts.legFL}</g>
        <g transform={step([840, 620], 0, 6)}>{parts.legBL}</g>
        <g transform={tf(654, 502, { ty: bob })}>{parts.kain}</g>
        <g transform={tf(400, 350, { ty: bob, rotate: head })}>
          <g transform={tf(285, 190, { rotate: earL })}>{parts.telingaL}</g>
          <g transform={tf(425, 245, { rotate: earR })}>{parts.telingaR}</g>
          {parts.kepala}
        </g>
      </g>
    </Stage>
  );
};
