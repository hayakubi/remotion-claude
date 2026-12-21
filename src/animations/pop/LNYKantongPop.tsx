import React from "react";
import { Easing } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, nested, parts } from "../../svg/01-LNY-kantong";
import { tf } from "../../utils";
import { OUT, hop, idle, pop, seg, settle, squash, useT } from "./popMotion";
import type { SceneProps } from "../../types";

const S = 0.9;

/** Kantong jatuh dan mendarat dengan squash (objek lentur), lalu motif dan tali menyusul. */
export const LNYKantongPop: React.FC<SceneProps> = ({ background }) => {
  const t = useT();
  const body = pop(t, { at: 3, out: OUT + 9, inDur: 14 });
  const fall = -200 * (1 - seg(t, 3, 14, Easing.in(Easing.quad)));
  const jump = hop(t);
  const sq = squash(t, 17, 11) - 0.35 * squash(t, 28, 10) + 0.8 * jump.sq + 0.18 * idle(t, 40);
  const square = pop(t, { at: 18, out: OUT + 6 });
  const flower = pop(t, { at: 22, out: OUT + 4, over: 1.5 });
  const tie = pop(t, { at: 20, out: OUT + 3 });
  const cord = pop(t, { at: 24, out: OUT, over: 1.5 });
  const ruffle = settle(t, 17, 7, 22, 18) + 3 * idle(t, 34) + settle(t, 113, 6, 22, 14) * (1 - seg(t, OUT - 14, 14, Easing.linear));

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(550, 1030, { ty: fall - 55 * jump.lift, sx: body * (1 + 0.11 * sq), sy: body * (1 - 0.13 * sq) })}>
          {parts.bodyKantong}
          <g transform={tf(508, 675, { sx: square, sy: square })}>
            {nested.outerSquare}
            {nested.innerSquare}
          </g>
          <g transform={tf(510, 673, { rotate: -90 * (1 - flower) + 14 * idle(t, 60), sx: flower, sy: flower })}>{nested.bunga}</g>
          <g transform={`translate(540 300) skewX(${ruffle}) translate(-540 -300)`}>{parts.atasKantong}</g>
          <g transform={tf(590, 300, { sx: tie, sy: tie })}>
            {nested.ikatanUtama}
            {nested.buletanIkatan}
          </g>
          <g transform={tf(630, 310, { rotate: settle(t, 30, 17, 24, 30) + 7 * idle(t, 40, -2) + settle(t, 116, 14, 22, 16) * (1 - seg(t, OUT - 14, 14, Easing.linear)), sx: cord, sy: cord })}>{nested.taliPendek}</g>
          <g transform={tf(645, 305, { rotate: settle(t, 27, 14, 30, 34) + 6 * idle(t, 40, -1) + settle(t, 113, 12, 26, 18) * (1 - seg(t, OUT - 14, 14, Easing.linear)), sx: cord, sy: cord })}>{nested.taliPanjang}</g>
        </g>
      </g>
    </Stage>
  );
};
