// File ini dibuat otomatis oleh scripts/svg-to-tsx.mjs dari public/svg/animated/02-val-heart1.svg. Jangan diedit manual.
import React from "react";

export const defs = (
  <defs>
    <style>{`.s02-val-heart1-1{fill:none;}.s02-val-heart1-2{clip-path:url(#s02-val-heart1-clip-path);}.s02-val-heart1-3{fill:#fe5263;}.s02-val-heart1-4{fill:#fa4a55;}.s02-val-heart1-5{fill:#fe9fa2;}.s02-val-heart1-6{fill:#fd544f;}`}</style>
    <clipPath id="s02-val-heart1-clip-path">
      <path className="s02-val-heart1-1" d="M529.67,428s131.81-155.77,308.56-62.91c74.93,39.38,104.6,228.07,13.48,352C727.9,885.43,451,992.71,411.34,986.67,372.81,980.8,142,775.13,84.8,577.75c-45.1-155.66,58.8-311.17,167.76-325C499.71,221.26,529.67,428,529.67,428Z" />
    </clipPath>
  </defs>
);

/** Setiap elemen tingkat-atas ber-id pada SVG asli. */
export const parts = {
  heart: (
    <g id="heart">
      <g className="s02-val-heart1-2">
        <path className="s02-val-heart1-3" d="M529.67,428s131.81-155.77,308.56-62.91c74.93,39.38,104.6,228.07,13.48,352C727.9,885.43,451,992.71,411.34,986.67,372.81,980.8,142,775.13,84.8,577.75c-45.1-155.66,58.8-311.17,167.76-325C499.71,221.26,529.67,428,529.67,428Z" />
        <path className="s02-val-heart1-4" d="M769.33,318.12c-12.15-.16-8,65.91,0,83.88s103.85,99.86,22,249.64S483.73,855.35,425.82,861.34s-253.64-63.9-253.64-63.9S312,1011.13,411.84,1015.13,829.53,877.32,908.27,693.58,921.11,320.12,769.33,318.12Z" />
      </g>
    </g>
  ),
  highlight: (
    <path id="highlight" className="s02-val-heart1-5" d="M283.27,323.11c-1.08-19.86-52.72-19.73-86.13,3.75-38.61,27.14-58.38,81.08-36.7,100.35,22.53,20,29.66-25,57-55.39C239.11,347.67,284.26,341.36,283.27,323.11Z" />
  ),
  splash1: (
    <path id="splash1" className="s02-val-heart1-6" d="M695.93,244.48c-27-7.49-25.46-155.78,30-151.29S722.89,252,695.93,244.48Z" />
  ),
  splash2: (
    <path id="splash2" className="s02-val-heart1-6" d="M794.79,269.19c-21-17.18,72.64-146.79,105.6-114.59S819.5,289.41,794.79,269.19Z" />
  ),
  splash3: (
    <path id="splash3" className="s02-val-heart1-6" d="M885.41,345.58c-7.35-19.37,122.07-40.44,120.58-6S893.65,367.3,885.41,345.58Z" />
  ),
};

/** Isi dari grup pembungkus ber-clip (untuk grup yang hanya punya satu anak <g>). */
export const inner = {
  heart: (
    <>
      <path className="s02-val-heart1-3" d="M529.67,428s131.81-155.77,308.56-62.91c74.93,39.38,104.6,228.07,13.48,352C727.9,885.43,451,992.71,411.34,986.67,372.81,980.8,142,775.13,84.8,577.75c-45.1-155.66,58.8-311.17,167.76-325C499.71,221.26,529.67,428,529.67,428Z" />
      <path className="s02-val-heart1-4" d="M769.33,318.12c-12.15-.16-8,65.91,0,83.88s103.85,99.86,22,249.64S483.73,855.35,425.82,861.34s-253.64-63.9-253.64-63.9S312,1011.13,411.84,1015.13,829.53,877.32,908.27,693.58,921.11,320.12,769.33,318.12Z" />
    </>
  ),
};

/** Nama class yang memberi clip-path pada pembungkus di atas. */
export const clipClass = {
  heart: "s02-val-heart1-2",
};

/** Elemen ber-id yang bersarang di dalam bagian tingkat-atas. */
export const nested = {

};

/** Anak tanpa id dari grup (mis. kumpulan percikan), diakses lewat indeks. */
export const kids = {

};
