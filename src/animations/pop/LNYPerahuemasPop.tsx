import React from "react";
import { Stage } from "../../components/Stage";
import { defs, kids, parts } from "../../svg/01-LNY-perahuemas";
import { tf } from "../../utils";
import { OUT, pop, settle, squash, useT } from "./popMotion";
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
  const sq = squash(t, 17, 12);
  const sparkles = Array.isArray(kids.sparks) ? kids.sparks : [parts.sparks];

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 941, { rotate: settle(t, 18, 3, 26, 18), sx: body * (1 + 0.04 * sq), sy: body * (1 - 0.05 * sq) })}>
          {parts.bodyEmas}
          <g transform={tf(535, 600, { sx: nugget, sy: nugget })}>{parts.buletanEmas}</g>
        </g>
        {sparkles.map((s, i) => {
          const c = SPARKS[i] ?? SPARKS[0];
          const k = pop(t, { at: 22 + i * 3, out: OUT + (2 - i) * 3, inDur: 14, over: 1.6 });
          return (
            <g
              key={i}
              transform={tf(c.cx, c.cy, {
                tx: (540 - c.cx) * 0.4 * (1 - k),
                ty: (480 - c.cy) * 0.4 * (1 - k),
                sx: k,
                sy: k,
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
