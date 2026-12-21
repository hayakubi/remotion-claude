import React from "react";
import { Easing } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, nested } from "../../svg/01-LNY-kipas";
import { tf } from "../../utils";
import { OUT, pop, seg, settle, useT } from "./popMotion";
import type { SceneProps } from "../../types";

const S = 0.9;
const PX = 620;
const PY = 650;

/** Pegangan muncul, kipas terbuka berputar dari porosnya, bunga dan rumbai menyusul. */
export const LNYKipasPop: React.FC<SceneProps> = ({ background }) => {
  const t = useT();
  const handle = pop(t, { at: 3, out: OUT + 10, inDur: 12 });
  const ribs = pop(t, { at: 6, out: OUT + 8 });
  const leaf = pop(t, { at: 9, out: OUT + 5, inDur: 22, over: 1 });
  const open = seg(t, 9, 24, Easing.out(Easing.exp));
  const close = seg(t, OUT + 5, 14, Easing.in(Easing.cubic));
  const turn = -55 * (1 - open) + 40 * close + settle(t, 22, 4, 28, 22);
  const flowerR = pop(t, { at: 22, out: OUT + 3, over: 1.5 });
  const flowerL = pop(t, { at: 25, out: OUT + 2, over: 1.5 });
  const dots = pop(t, { at: 29, out: OUT + 1 });
  const ribbon = pop(t, { at: 18, out: OUT, over: 1.4 });

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(PX, PY, { rotate: settle(t, 26, -2.5, 36, 26) })}>
          <g transform={tf(PX, PY, { rotate: turn * 0.8, sx: ribs, sy: ribs })}>{nested.tangkaiKipas}</g>
          <g transform={tf(640, 678, { rotate: settle(t, 24, 18, 26, 34), sx: ribbon, sy: ribbon })}>
            {nested.pita}
            {nested.buletaKuning}
          </g>
          <g transform={tf(PX, PY, { sx: handle, sy: handle })}>{nested.handleKipas}</g>
          <g transform={tf(PX, PY, { rotate: turn, sx: leaf, sy: leaf })}>
            {nested.daunKipas}
            <g transform={tf(618, 258, { sx: flowerR, sy: flowerR })}>{nested.bungaKanan}</g>
            <g transform={tf(347, 402, { sx: flowerL, sy: flowerL })}>{nested.bungaKiri}</g>
            <g transform={tf(524, 390, { sx: dots, sy: dots })}>{nested.buletan}</g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
