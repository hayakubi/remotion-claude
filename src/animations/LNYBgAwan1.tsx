import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FullStage } from "../components/FullStage";
import * as H from "../svg/03-lnybg-awan1_h";
import * as P from "../svg/03-lnybg-awan1_p";
import { wave } from "./lnyMotion";
import { Dots, Twinkles } from "./lnyBg";
import type { SceneProps } from "../types";

// Tiap awan: [elemen, arah geser x, fase]
type Cloud = [React.ReactNode, number, number];

const Scene: React.FC<SceneProps & { art: typeof H | typeof P; clouds: Cloud[]; portrait?: boolean }> = ({
  background,
  art,
  clouds,
  portrait,
}) => {
  const u = useCurrentFrame() / useVideoConfig().durationInFrames;
  return (
    <FullStage background={background} portrait={portrait}>
      {art.defs}
      {clouds.map(([el, dir, phase], i) => (
        <g key={i} transform={`translate(${dir * 14 * wave(u, 1, phase)} ${4 * wave(u, 1, phase + 1.6)})`}>
          {el}
        </g>
      ))}
      <Twinkles items={art.kids.stars} u={u} />
      <Dots items={art.kids.dots} u={u} />
      <Twinkles items={[art.nested.spark]} u={u} />
    </FullStage>
  );
};

export const LNYBgAwan1H: React.FC<SceneProps> = (props) => (
  <Scene
    {...props}
    art={H}
    clouds={[
      [H.nested.awanLT, 1, 0],
      [H.nested.awanRT, -1, 1.6],
      [H.nested.awanLB, 1, 3.1],
      [H.nested.awanRB, -1, 4.6],
    ]}
  />
);

export const LNYBgAwan1P: React.FC<SceneProps> = (props) => (
  <Scene
    {...props}
    portrait
    art={P}
    clouds={[
      [P.nested.awanLT, 1, 0],
      [P.nested.awanMT, -1, 1],
      [P.nested.awanRT, 1, 2.1],
      [P.nested.awanRB, -1, 3.1],
      [P.nested.awanMB, 1, 4.2],
      [P.nested.awanLB, -1, 5.2],
    ]}
  />
);
