import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { defs, parts } from "../svg/02-val-cupid";
import { tf } from "../utils";
import { wave } from "./lnyMotion";
import type { SceneProps } from "../types";

const S = 0.9;

/**
 * Cupid memanah (8 detik, loop mulus): melayang naik-turun dengan badan sedikit miring,
 * sayap mengepak 4 kali per loop (sayap kecil ikut), kaki menendang bergantian, kepala dan
 * rambut mengangguk, lengan beserta busur ikut bergoyang, anak panah ditarik lalu dilepas
 * dengan ujung hati berdenyut.
 */
export const VALCupid: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const hover = 16 * wave(u, 2, 0.3) + 4 * wave(u, 4, 1.0);
  const tilt = 3 * wave(u, 2, 1.1);
  const flap = 11 * wave(u, 4, 0);
  const kickL = 8 * wave(u, 2, 0.2);
  const kickR = -8 * wave(u, 2, 0.2 + 1.2);
  const nod = 3 * wave(u, 2, -0.6);
  const arm = 2.2 * wave(u, 2, 0.5);
  const pull = 22 * (0.5 + 0.5 * wave(u, 2, -0.5));
  const tip = 1 + 0.12 * wave(u, 4, 0.4);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(470, 620, { ty: hover, rotate: tilt })}>
          <g transform={tf(420, 770, { rotate: kickL })}>{parts.kakiL}</g>
          <g transform={tf(380, 700, { rotate: kickR })}>{parts.kakiR}</g>
          <g transform={tf(360, 520, { rotate: flap })}>
            {parts.sayap}
            {parts.sayapKecil}
          </g>
          {parts.bawahan}
          {parts.atasan}
          <g transform={tf(430, 560, { rotate: arm })}>
            <g transform={tf(930, 552, { tx: -pull })}>
              <g transform={tf(960, 553, { sx: tip, sy: tip })}>{parts.busur}</g>
            </g>
            {parts.panah}
            {parts.tanganL}
            {parts.tanganR}
          </g>
          <g transform={tf(500, 500, { rotate: nod })}>
            {parts.kepala}
            {parts.rambut}
          </g>
        </g>
      </g>
    </Stage>
  );
};
