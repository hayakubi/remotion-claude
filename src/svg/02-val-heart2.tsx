// File ini dibuat otomatis oleh scripts/svg-to-tsx.mjs dari public/svg/animated/02-val-heart2.svg. Jangan diedit manual.
import React from "react";

export const defs = (
  <defs>
    <style>{`.s02-val-heart2-1{fill:none;}.s02-val-heart2-2{fill:#f64247;}.s02-val-heart2-3{fill:#fd8b88;}.s02-val-heart2-4{clip-path:url(#s02-val-heart2-clip-path);}.s02-val-heart2-5{fill:#fe9096;}.s02-val-heart2-6{fill:url(#linear-gradient);}.s02-val-heart2-7{fill:#fd544f;}`}</style>
    <clipPath id="s02-val-heart2-clip-path">
      <path className="s02-val-heart2-1" d="M741.6,578.39S859.14,476.74,947,571c37,39.7,48.71,112.25-29.65,197s-273.93,160.4-288,156.72c-14.35-3.75-119.66-126-144-246.73S532.24,500.31,584.88,482C713,437.56,741.6,578.39,741.6,578.39Z" />
    </clipPath>
    <linearGradient id="linear-gradient" x1="565.47" y1="891.17" x2="1012.05" y2="633.34" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor="#fe878c" stopOpacity="0" />
      <stop offset="1" stopColor="#fe878c" />
    </linearGradient>
  </defs>
);

/** Setiap elemen tingkat-atas ber-id pada SVG asli. */
export const parts = {
  hatiMerah: (
    <g id="hati-merah">
      <path className="s02-val-heart2-2" d="M428.17,310S488.52,108.24,682.3,165.42C752.17,186,833.21,289.66,776.82,437.21S502.67,840,480.43,842.06c-19.06,1.74-235.54-82-347.7-222.37C40.16,503.87,36,335.46,120,268.66,305.86,121,428.17,310,428.17,310Z" />
      <path id="highlight" className="s02-val-heart2-3" d="M215.86,297.78c-18.31-15.09-55.56.73-78.36,31.24-24.75,33.1-33.38,82.43-5.83,100.07,28.14,18,24.36-25.6,45-65.48S230,309.44,215.86,297.78Z" />
    </g>
  ),
  hatiPink: (
    <g id="hati-pink">
      <g className="s02-val-heart2-4">
        <path className="s02-val-heart2-5" d="M741.6,578.39S859.14,476.74,947,571c37,39.7,48.71,112.25-29.65,197s-273.93,160.4-288,156.72c-14.35-3.75-119.66-126-144-246.73S532.24,500.31,584.88,482C713,437.56,741.6,578.39,741.6,578.39Z" />
        <path className="s02-val-heart2-6" d="M924.79,538.16s-36,30.7-30.7,49.76,47.65,84.72-30.71,167.31S578.53,903.48,578.53,903.48,574.3,945.84,641,942.66s299.91-95.3,334.73-166.25S1022.21,563.57,924.79,538.16Z" />
      </g>
    </g>
  ),
  splash1: (
    <path id="splash1" className="s02-val-heart2-7" d="M869.73,396.26c-36-16.36,19.06-151.42,60.36-132.36S893,406.85,869.73,396.26Z" />
  ),
  splash2: (
    <path id="splash2" className="s02-val-heart2-7" d="M914.21,439.41c-10.31-16.36,87.36-89.74,104-58.77S927.71,460.86,914.21,439.41Z" />
  ),
};

/** Isi dari grup pembungkus ber-clip (untuk grup yang hanya punya satu anak <g>). */
export const inner = {
  hatiPink: (
    <>
      <path className="s02-val-heart2-5" d="M741.6,578.39S859.14,476.74,947,571c37,39.7,48.71,112.25-29.65,197s-273.93,160.4-288,156.72c-14.35-3.75-119.66-126-144-246.73S532.24,500.31,584.88,482C713,437.56,741.6,578.39,741.6,578.39Z" />
      <path className="s02-val-heart2-6" d="M924.79,538.16s-36,30.7-30.7,49.76,47.65,84.72-30.71,167.31S578.53,903.48,578.53,903.48,574.3,945.84,641,942.66s299.91-95.3,334.73-166.25S1022.21,563.57,924.79,538.16Z" />
    </>
  ),
};

/** Nama class yang memberi clip-path pada pembungkus di atas. */
export const clipClass = {
  hatiPink: "s02-val-heart2-4",
};

/** Elemen ber-id yang bersarang di dalam bagian tingkat-atas. */
export const nested = {
  highlight: (
    <path id="highlight" className="s02-val-heart2-3" d="M215.86,297.78c-18.31-15.09-55.56.73-78.36,31.24-24.75,33.1-33.38,82.43-5.83,100.07,28.14,18,24.36-25.6,45-65.48S230,309.44,215.86,297.78Z" />
  ),
};

/** Anak tanpa id dari grup (mis. kumpulan percikan), diakses lewat indeks. */
export const kids = {

};
