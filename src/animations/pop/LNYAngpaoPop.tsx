import React from "react";
import { Easing } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, nested, parts } from "../../svg/01-LNY-angpao";
import { tf } from "../../utils";
import { OUT, hop, idle, pop, seg, settle, squash, useT } from "./popMotion";
import type { SceneProps } from "../../types";

const S = 0.9;

/** Amplop naik dari bawah lewat lintasan melengkung; motif, simpul, dan rumbai menyusul. */
export const LNYAngpaoPop: React.FC<SceneProps> = ({ background }) => {
  const t = useT();
  const body = pop(t, { at: 3, out: OUT + 9, inDur: 18 });
  const rise = 1 - seg(t, 3, 22, Easing.out(Easing.cubic));
  const jump = hop(t);
  const sq = squash(t, 18) + jump.sq;
  const motif = pop(t, { at: 11, out: OUT + 6, over: 1.5 });
  const cordPop = pop(t, { at: 15, out: OUT + 3 });
  const tassel = pop(t, { at: 20, out: OUT, over: 1.5 });

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(520, 520, { tx: -90 * rise * rise, ty: 240 * rise - 60 * jump.lift + 12 * idle(t, 46), rotate: -10 * rise + settle(t, 20, 3, 34, 24) + 3 * idle(t, 58, 1) })}>
          <g transform={tf(520, 520, { sx: body * (1 + 0.06 * sq), sy: body * (1 - 0.07 * sq) })}>
            {parts.bodyAmplop}
            <g transform={tf(539, 520, { rotate: -40 * (1 - motif) + 8 * idle(t, 40), sx: motif, sy: motif })}>{parts.motifAmplop}</g>
            <g transform={tf(505, 340, { rotate: settle(t, 19, -10, 30, 28) - 4 * idle(t, 46, -1) + settle(t, 95, 8, 28, 20) * (1 - seg(t, OUT - 14, 14, Easing.linear)), sx: cordPop, sy: cordPop })}>
              <g transform={tf(572, 712, { rotate: settle(t, 25, 16, 26, 32) + 6 * idle(t, 46, -2) + settle(t, 113, 14, 24, 18) * (1 - seg(t, OUT - 14, 14, Easing.linear)), sx: tassel, sy: tassel })}>{nested.rumbai}</g>
              {nested.buletanBawah}
              {nested.taliPita}
              {nested.buletanAtas}
            </g>
          </g>
        </g>
      </g>
    </Stage>
  );
};
