import React from "react";
import { Stage } from "../../components/Stage";
import { defs, kids, parts } from "../../svg/01-LNY-perahuemas";
import { tf } from "../../utils";
import { OUT, hop, idle, pop, settle, squash, useT } from "./popMotion";
import type { SceneProps } from "../../types";

const S = 0.9;
const SPARKS = [
  { cx: 370, cy: 252 },
  { cx: 576, cy: 212 },
  { cx: 762, cy: 300 },
];

/** Perahu emas muncul dari dasarnya, gumpalan emas menyusul, percikan meletus satu per satu. */
export const LNYPerahuemasPop: React.FC<SceneProps> = ({ background }) => {
  const t = useT();
  const body = pop(t, { at: 3, out: OUT + 9, inDur: 18, over: 1.5 });
  const nugget = pop(t, { at: 11, out: OUT + 6, over: 1.4 });
  const jump = hop(t);
  const sq = squash(t, 17, 12) + jump.sq;
  const late = hop(t, 91); // gumpalan emas tertinggal 3 frame
  const sparkles = Array.isArray(kids.sparks) ? kids.sparks : [parts.sparks];

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 941, { ty: -60 * jump.lift, rotate: settle(t, 18, 3, 26, 18) + 2.5 * idle(t, 48), sx: body * (1 + 0.07 * sq), sy: body * (1 - 0.09 * sq) })}>
          {parts.bodyEmas}
          <g transform={tf(535, 600, { ty: -18 * late.lift, sx: nugget * (1 + 0.03 * idle(t, 30)), sy: nugget * (1 + 0.03 * idle(t, 30)) })}>{parts.buletanEmas}</g>
        </g>
        {sparkles.map((s, i) => {
          const c = SPARKS[i] ?? SPARKS[0];
          const k = pop(t, { at: 22 + i * 3, out: OUT + (2 - i) * 3, inDur: 14, over: 1.6 });
          return (
            <g
              key={i}
              transform={tf(c.cx, c.cy, {
                tx: (540 - c.cx) * (0.4 * (1 - k) - 0.07 * idle(t, 30, i * 2)),
                ty: (480 - c.cy) * (0.4 * (1 - k) - 0.07 * idle(t, 30, i * 2)) - 40 * jump.lift,
                sx: k * (1 + 0.15 * idle(t, 30, i * 2)),
                sy: k * (1 + 0.15 * idle(t, 30, i * 2)),
              })}
            >
              {s}
            </g>
          );
        })}
      </g>
    </Stage>
  );
};
