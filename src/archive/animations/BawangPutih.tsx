import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { defs, kids, nested, parts } from "../../svg/BawangPutih";
import { TAU, blink, tf } from "../../utils";
import type { SceneProps } from "./Hourglass";

const S = 0.9;

/**
 * Bawang putih (8 detik, loop mulus): umbinya bernapas pelan, lapisan depannya
 * bergoyang ringan, dan matanya berkedip dua kali per loop. Grup pembungkus
 * memakai klip asli agar sorotan dan bayangan tetap berada di dalam siluet.
 */
export const BawangPutih: React.FC<SceneProps> = ({ background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;

  const breathe = 0.01 * Math.sin(TAU * u);
  const layer = 1.5 * Math.sin(TAU * u + 0.5);
  const lid = blink(u, 2, 0.2, 0.05);

  return (
    <Stage background={background}>
      {defs}
      <g transform={tf(540, 540, { sx: S, sy: S })}>
        <g transform={tf(540, 950, { sx: 1 + breathe, sy: 1 - breathe })}>
          <g className="bawangputih-2">
            {parts.mainBody}
            {kids.root?.map((el, i) => (
              <React.Fragment key={i}>{el}</React.Fragment>
            ))}
            <g transform={tf(500, 500, { rotate: layer })}>
              {parts.frontBody}
              {nested.blushKiri}
              {nested.blushKanan}
              <g transform={tf(421.92, 624.97, { sy: 1 - 0.9 * lid })}>{nested.mataKiri}</g>
              <g transform={tf(647.02, 631.25, { sy: 1 - 0.9 * lid })}>{nested.mataKanan}</g>
              {nested.mulut}
            </g>
            {parts.lingkaranUjung}
          </g>
        </g>
      </g>
    </Stage>
  );
};
