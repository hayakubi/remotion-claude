import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FullStage } from "../components/FullStage";
import * as H from "../svg/03-lnybg-awan2_h";
import * as P from "../svg/03-lnybg-awan2_p";
import { wave } from "./lnyMotion";
import { Dots, Twinkles } from "./lnyBg";
import type { SceneProps } from "../types";

const RADII = [24.86, 47.25, 68.5, 89.75];

// Kilau cahaya pelan yang merambat dari busur kecil ke besar; busurnya sendiri tidak bergerak.
const shimmer = (arcs: React.ReactElement[], u: number, offset: number) =>
  arcs.map((arc, i) => {
    const r = parseFloat((arc.props as { d: string }).d.split("a")[1]);
    const rank = RADII.findIndex((v) => Math.abs(v - r) < 1);
    return (
      <g key={i} opacity={0.86 + 0.14 * wave(u, 1, -rank * 0.7 - offset)}>
        {arc}
      </g>
    );
  });

const Scene: React.FC<SceneProps & { art: typeof H | typeof P; sparks: React.ReactElement[][]; portrait?: boolean }> = ({
  background,
  art,
  sparks,
  portrait,
}) => {
  const u = useCurrentFrame() / useVideoConfig().durationInFrames;
  const { cloudLT, cloudRT, cloudLB, cloudRB, stars, dots } = art.kids;
  return (
    <FullStage background={background} portrait={portrait}>
      {art.defs}
      {[cloudLT, cloudRT, cloudLB, cloudRB].map((arcs, i) => (
        <g key={i} transform={`translate(${(i % 2 ? -1 : 1) * 10 * wave(u, 1, i * 0.8)} 0)`}>
          {shimmer(arcs, u, i * 1.4)}
        </g>
      ))}
      <Twinkles items={stars} u={u} />
      <Twinkles
        u={u}
        items={sparks.map((parts, i) => (
          <g key={i}>
            {parts.map((part, k) => (
              <React.Fragment key={k}>{part}</React.Fragment>
            ))}
          </g>
        ))}
      />
      <Dots items={dots} u={u} />
    </FullStage>
  );
};

export const LNYBgAwan2H: React.FC<SceneProps> = (props) => (
  <Scene {...props} art={H} sparks={[H.kids.spark, H.kids.spark2]} />
);

export const LNYBgAwan2P: React.FC<SceneProps> = (props) => (
  <Scene {...props} portrait art={P} sparks={[P.kids.spark, P.kids.spark2, P.kids.spark3]} />
);
