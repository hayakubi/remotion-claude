// File ini dibuat otomatis oleh scripts/svg-to-tsx.mjs dari public/svg/animated/02-val-kalender.svg. Jangan diedit manual.
import React from "react";

export const defs = (
  <defs>
    <style>{`.s02-val-kalender-1,.s02-val-kalender-4,.s02-val-kalender-9{fill:none;}.s02-val-kalender-2{fill:#fddcc0;}.s02-val-kalender-3{fill:#fdd7b6;}.s02-val-kalender-4{stroke:#ca3536;}.s02-val-kalender-4,.s02-val-kalender-9{stroke-linecap:round;stroke-linejoin:round;stroke-width:24.07px;}.s02-val-kalender-5{clip-path:url(#s02-val-kalender-clip-path);}.s02-val-kalender-6{fill:#fef1e2;}.s02-val-kalender-7{fill:#fd5955;}.s02-val-kalender-8{fill:#c23834;}.s02-val-kalender-9{stroke:#dd393f;}.s02-val-kalender-10{fill:#fe797a;}.s02-val-kalender-11{fill:#fd544f;}`}</style>
    <clipPath id="s02-val-kalender-clip-path">
      <path className="s02-val-kalender-1" d="M190.05,176.55c-42.9.93-52.92,30-52.92,79.39s-18.6,527.81-20,562.14,22.41,59.6,83.92,63.41,490.14,15.26,539.73,15.26,65.8-28.61,71.52-68.66S848.51,276,848.51,236.87s-19.08-45.78-70.57-47.68S288.75,174.41,190.05,176.55Z" />
    </clipPath>
  </defs>
);

/** Setiap elemen tingkat-atas ber-id pada SVG asli. */
export const parts = {
  shadowL: (
    <path id="shadow-l" className="s02-val-kalender-2" d="M137.13,255.94S88.5,735.83,87.06,792.33s20.75,68.58,72.24,67.55S137.13,255.94,137.13,255.94Z" />
  ),
  shadowB: (
    <path id="shadow-b" className="s02-val-kalender-3" d="M126.16,771.83s-4.89,55.31-9.12,95.84,17.23,54.35,85.89,57.69,484.9,15,545,12.87S805.83,896,803,842.4,126.16,771.83,126.16,771.83Z" />
  ),
  kaitBack4: (
    <path id="kait-back-4" className="s02-val-kalender-4" d="M276.83,141.51c-15.74,0-24.79,31.94-16.21,58.64" />
  ),
  kaitBack3: (
    <path id="kait-back-3" className="s02-val-kalender-4" d="M432,141.51c-15.73,0-24.79,31.94-16.21,58.64" />
  ),
  kaitBack2: (
    <path id="kait-back-2" className="s02-val-kalender-4" d="M590.08,141.51c-15.74,0-24.8,31.94-16.21,58.64" />
  ),
  kaitBack1: (
    <path id="kait-back-1" className="s02-val-kalender-4" d="M740.72,149.45c-15.73,0-24.79,32-16.21,58.65" />
  ),
  bodyKalender: (
    <g id="body-kalender">
      <g className="s02-val-kalender-5">
        <path className="s02-val-kalender-6" d="M190.05,176.55c-42.9.93-52.92,30-52.92,79.39s-18.6,527.81-20,562.14,22.41,59.6,83.92,63.41,490.14,15.26,539.73,15.26,65.8-28.61,71.52-68.66S848.51,276,848.51,236.87s-19.08-45.78-70.57-47.68S288.75,174.41,190.05,176.55Z" />
        <polygon className="s02-val-kalender-7" points="95.65 347.48 889.51 366.08 889.51 176.31 132.29 160.1 95.65 347.48" />
      </g>
    </g>
  ),
  lubang4: (
    <circle id="lubang-4" className="s02-val-kalender-8" cx="273.01" cy="248.79" r="24.79" />
  ),
  kait4: (
    <path id="kait-4" className="s02-val-kalender-9" d="M273,248.79c24.8-22.41,35.3-107.28,3.82-107.28" />
  ),
  lubang3: (
    <circle id="lubang-3" className="s02-val-kalender-8" cx="428.2" cy="248.79" r="24.79" />
  ),
  kait3: (
    <path id="kait-3" className="s02-val-kalender-9" d="M428.2,248.79C453,226.38,463.5,141.51,432,141.51" />
  ),
  lubang2: (
    <circle id="lubang-2" className="s02-val-kalender-8" cx="586.26" cy="248.79" r="24.79" />
  ),
  kait2: (
    <path id="kait-2" className="s02-val-kalender-9" d="M586.26,248.79c24.8-22.41,35.3-107.28,3.82-107.28" />
  ),
  lubang1: (
    <circle id="lubang-1" className="s02-val-kalender-8" cx="736.91" cy="256.73" r="24.79" />
  ),
  kait1: (
    <path id="kait-1" className="s02-val-kalender-9" d="M736.91,256.73c24.79-22.41,35.29-107.28,3.81-107.28" />
  ),
  hati: (
    <path id="hati" className="s02-val-kalender-10" d="M485.19,531.53s62.94-103,153.53-63.89c36.78,15.87,61.68,85.76,30.51,145.89C623.63,701.5,501,785.18,474.7,785.18c-26.86,0-138.65-89.14-176.89-177.37-24.9-57.42-.58-121,36.71-137C444.18,423.77,485.19,531.53,485.19,531.53Z" />
  ),
  splash3: (
    <path id="splash3" className="s02-val-kalender-11" d="M883.79,717.48c-12.91-21.26,66.75-82,80.1-60.56S891.89,730.83,883.79,717.48Z" />
  ),
  splash2: (
    <path id="splash2" className="s02-val-kalender-11" d="M888.56,769.45c.47-17.65,106.32-16.69,104.41,10S888.08,787.09,888.56,769.45Z" />
  ),
  splash1: (
    <path id="splash1" className="s02-val-kalender-11" d="M877.59,834.29c-12,14.49,47.68,80.58,78.67,59.6S889,820.46,877.59,834.29Z" />
  ),
};

/** Isi dari grup pembungkus ber-clip (untuk grup yang hanya punya satu anak <g>). */
export const inner = {
  bodyKalender: (
    <>
      <path className="s02-val-kalender-6" d="M190.05,176.55c-42.9.93-52.92,30-52.92,79.39s-18.6,527.81-20,562.14,22.41,59.6,83.92,63.41,490.14,15.26,539.73,15.26,65.8-28.61,71.52-68.66S848.51,276,848.51,236.87s-19.08-45.78-70.57-47.68S288.75,174.41,190.05,176.55Z" />
      <polygon className="s02-val-kalender-7" points="95.65 347.48 889.51 366.08 889.51 176.31 132.29 160.1 95.65 347.48" />
    </>
  ),
};

/** Nama class yang memberi clip-path pada pembungkus di atas. */
export const clipClass = {
  bodyKalender: "s02-val-kalender-5",
};

/** Elemen ber-id yang bersarang di dalam bagian tingkat-atas. */
export const nested = {

};

/** Anak tanpa id dari grup (mis. kumpulan percikan), diakses lewat indeks. */
export const kids = {

};
