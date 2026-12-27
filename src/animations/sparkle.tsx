import React from "react";

const STAR = "M0,-34 C4,-10 10,-4 34,0 C10,4 4,10 0,34 C-4,10 -10,4 -34,0 C-10,-4 -4,-10 0,-34Z";

/** Kilau bintang empat sudut. `k` 0..1 mengatur ukuran, rotasi, dan kejernihan. */
export const Sparkle: React.FC<{ x: number; y: number; k: number; size?: number; fill?: string }> = ({
  x,
  y,
  k,
  size = 1,
  fill = "#FFF3C4",
}) => (
  <path
    d={STAR}
    fill={fill}
    opacity={0.9 * k}
    transform={`translate(${x} ${y}) rotate(${45 * k}) scale(${size * (0.3 + 0.9 * k)})`}
  />
);
