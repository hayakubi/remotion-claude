import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, nested, parts } from "../svg/01-LNY-kendang";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Kendang (8 detik, loop mulus): dua tongkat memukul bergantian 4 kali per loop. Tongkat
 * terangkat lalu jatuh ke kulit kendang, tiap pukulan membuat badan kendang menekan
 * (squash) dan kulitnya bergetar, pita dan rumbai di tengah berayun dengan jeda.
 */
export const LNYKendang: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  // 4 pukulan per loop: kiri di fase 0, kanan di fase π
  const sL = Math.sin(2 * Math.PI * 4 * u);
  const liftL = 17 * Math.pow(0.5 + 0.5 * sL, 2);
  const liftR = 17 * Math.pow(0.5 - 0.5 * sL, 2);
  const hit = Math.pow(Math.max(0, -sL), 10) + Math.pow(Math.max(0, sL), 10);
  const settle = 0.5 + 0.5 * wave(u, 8, 0);

  const drumSy = 1 - 0.03 * hit;
  const drumSx = 1 + 0.012 * hit;
  const drumTy = 8 * hit;
  const skinSy = 1 - 0.07 * hit;
  const lean = 1.2 * wave(u, 1, 0.4);
  const bob = 8 * wave(u, 2, 0.6);

  const ribbon = 7 * wave(u, 2, -1.2) + 5 * hit * wave(u, 4, 0.3);
  const tassel = 8 * wave(u, 4, -2.0) + 4 * wave(u, 2, 0.4);
  const knot = 7 * wave(u, 2, -0.6);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 1006, { ty: bob, rotate: lean })}>
          <g transform={tf(540, 1006, { ty: drumTy, sx: drumSx, sy: drumSy })}>
            {parts.body}
            <g transform={tf(542, 392, { sy: skinSy + 0.004 * settle })}>{parts.areaPukulKendang}</g>
            <g transform={tf(550, 601, { rotate: ribbon })}>
              {nested.taliAtas}
              {nested.taliBawah}
              <g transform={tf(547, 892, { rotate: tassel })}>{nested.rumbai}</g>
              {nested.buletanKuning}
              <g transform={tf(547, 732, { rotate: knot })}>
                {nested.atas}
                {nested.bawah}
                {nested.kanan}
                {nested.kiri}
                {nested.buletanPita}
              </g>
            </g>
          </g>
          <g transform={tf(190, 60, { rotate: -liftL })}>{parts.stickKiri}</g>
          <g transform={tf(900, 80, { rotate: liftR })}>{parts.stickKanan}</g>
        </g>
      </g>
    </Stage>
  );
};
