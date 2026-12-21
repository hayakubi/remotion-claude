import React from "react";
import { Easing } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, nested, parts } from "../../svg/01-LNY-lampion";
import { tf } from "../../utils";
import { OUT, pop, seg, settle, useT } from "./popMotion";
import type { SceneProps } from "../../types";

const S = 0.9;

/** Lampion turun dari atas, berayun lalu tenang; simpul dan rumbai menyusul. */
export const LNYLampionPop: React.FC<SceneProps> = ({ background }) => {
  const t = useT();
  const body = pop(t, { at: 3, out: OUT + 9, inDur: 20, over: 1 });
  const drop = -220 * (1 - seg(t, 3, 24, Easing.out(Easing.exp)));
  const capTop = pop(t, { at: 9, out: OUT + 6 });
  const capBottom = pop(t, { at: 12, out: OUT + 6 });
  const knot = pop(t, { at: 16, out: OUT + 3, over: 1.4 });
  const tassel = pop(t, { at: 20, out: OUT, over: 1.5 });

  const swing = settle(t, 8, 9, 40, 34);
  const knotSwing = settle(t, 20, 9, 30, 30);
  const tasselSwing = settle(t, 26, 16, 26, 34);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(543, 30, { ty: drop, rotate: swing })}>
          <g transform={tf(539, 668, { rotate: knotSwing, sx: knot, sy: knot })}>
            {nested.taliUjungAtas}
            {nested.kanan}
            {nested.kiri}
            {nested.atas}
            {nested.bawah}
            {nested.taliUjungBawah}
            <g transform={tf(540, 912, { rotate: tasselSwing, sx: tassel, sy: tassel })}>{nested.rumbai}</g>
            <g transform={tf(540, 909, { sx: tassel, sy: tassel })}>{nested.lingkaran}</g>
          </g>
          <g transform={tf(541, 419, { sx: body, sy: body })}>{parts.bodyLampion}</g>
          <g transform={tf(541, 200, { sx: capTop, sy: capTop })}>
            {parts.taliAtas}
            {parts.tutupKuningAtas}
          </g>
          <g transform={tf(539, 650, { sx: capBottom, sy: capBottom })}>{parts.tutupKuningBawah}</g>
        </g>
      </g>
    </Stage>
  );
};
