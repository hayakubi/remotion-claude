import React from "react";
import { wave } from "./lnyMotion";

// Gerak bersama untuk latar: pelan dan halus supaya tidak berebut perhatian dengan teks.

const centered: React.CSSProperties = { transformBox: "fill-box", transformOrigin: "center" };

/** Bintang berkelip lembut di tempatnya. */
export const Twinkles: React.FC<{ items: React.ReactElement[]; u: number }> = ({ items, u }) => (
  <>
    {items.map((item, i) => {
      const t = wave(u, 2, i * 1.8);
      return (
        <g key={i} opacity={0.8 + 0.2 * t}>
          <g style={{ ...centered, transform: `rotate(${6 * wave(u, 1, i)}deg) scale(${1 + 0.1 * t})` }}>{item}</g>
        </g>
      );
    })}
  </>
);

/** Titik kecil melayang naik-turun. */
export const Dots: React.FC<{ items: React.ReactElement[]; u: number }> = ({ items, u }) => (
  <>
    {items.map((item, i) => (
      <g key={i} transform={`translate(0 ${7 * wave(u, 1, i * 1.9)})`}>
        {item}
      </g>
    ))}
  </>
);
