// File ini dibuat otomatis oleh scripts/svg-to-tsx.mjs dari public/svg/animated/04-ied-bulan.svg. Jangan diedit manual.
import React from "react";

export const defs = (
  <defs>
    <style>{`.s04-ied-bulan-1{fill:none;}.s04-ied-bulan-2{clip-path:url(#s04-ied-bulan-clip-path);}.s04-ied-bulan-3{fill:#fecb61;}.s04-ied-bulan-4{fill:url(#linear-gradient);}.s04-ied-bulan-5{fill:url(#linear-gradient-2);}.s04-ied-bulan-6{fill:#fefefe;opacity:0.1;}.s04-ied-bulan-7{fill:url(#linear-gradient-3);}.s04-ied-bulan-8{fill:url(#linear-gradient-4);}.s04-ied-bulan-9{fill:url(#linear-gradient-5);}`}</style>
    <clipPath id="s04-ied-bulan-clip-path">
      <path className="s04-ied-bulan-1" d="M977,658C925.36,846.5,752.85,984.93,548,984.93c-245.76,0-445-199.22-445-444.89s199.22-445,445-445a427.76,427.76,0,0,1,43.22,2.15,404.93,404.93,0,0,0-69,55.41c-144.89,144.89-154.66,370.11-21.79,503C625.45,780.78,832.29,779.43,977,658Z" />
    </clipPath>
    <linearGradient id="linear-gradient" x1="197.09" y1="966.29" x2="1042.48" y2="658.59" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor="#febb44" />
      <stop offset="1" stopColor="#ffbc48" />
    </linearGradient>
    <linearGradient id="linear-gradient-2" x1="406.17" y1="192.14" x2="751.84" y2="815.75" gradientUnits="userSpaceOnUse">
      <stop offset="0.36" stopColor="#feb944" />
      <stop offset="1" stopColor="#fecb61" />
    </linearGradient>
    <linearGradient id="linear-gradient-3" x1="625.19" y1="258.4" x2="852.65" y2="258.4" xlinkHref="#linear-gradient-2" />
    <linearGradient id="linear-gradient-4" x1="805.66" y1="445.69" x2="920.88" y2="445.69" xlinkHref="#linear-gradient-2" />
    <linearGradient id="linear-gradient-5" x1="589.78" y1="522.81" x2="728.12" y2="522.81" xlinkHref="#linear-gradient-2" />
  </defs>
);

/** Setiap elemen tingkat-atas ber-id pada SVG asli. */
export const parts = {
  bulan: (
    <g id="bulan">
      <g className="s04-ied-bulan-2">
        <path className="s04-ied-bulan-3" d="M977,658C925.36,846.5,752.85,984.93,548,984.93c-245.76,0-445-199.22-445-444.89s199.22-445,445-445a427.76,427.76,0,0,1,43.22,2.15,404.93,404.93,0,0,0-69,55.41c-144.89,144.89-154.66,370.11-21.79,503C625.45,780.78,832.29,779.43,977,658Z" />
        <path className="s04-ied-bulan-4" d="M126.25,771.38S340.61,972.85,593.12,921.77,867.86,645.54,867.86,645.54l155.62-39.15S996.58,977,606.57,1021.14,126.25,771.38,126.25,771.38Z" />
        <path className="s04-ied-bulan-5" d="M591.2,97.22S303,185.39,303,480.31,669.23,980.82,977,658Z" />
      </g>
      <path className="s04-ied-bulan-6" d="M198.56,637.37c24.71,3.69,24.9-42.47,23-90.78-2-50-7-102.33-37.41-100.87C124.36,448.6,150.29,630.17,198.56,637.37Z" />
      <path className="s04-ied-bulan-6" d="M229.54,690.69c22.74-28.18,93.67,61.24,69.89,83.57S196.4,731.75,229.54,690.69Z" />
    </g>
  ),
  bintang1: (
    <path id="bintang1" className="s04-ied-bulan-7" d="M848.34,252.52C785.84,232.36,765,211.48,744.8,149A6.16,6.16,0,0,0,733,149c-20.15,62.5-41,83.38-103.53,103.54a6.16,6.16,0,0,0,0,11.76c62.49,20.15,83.38,41,103.53,103.54a6.17,6.17,0,0,0,11.76,0c20.16-62.5,41-83.39,103.54-103.54A6.16,6.16,0,0,0,848.34,252.52Z" />
  ),
  bintang2: (
    <path id="bintang2" className="s04-ied-bulan-8" d="M918.7,442.71c-31.66-10.2-42.24-20.78-52.45-52.44a3.13,3.13,0,0,0-6,0c-10.21,31.66-20.78,42.24-52.44,52.44a3.13,3.13,0,0,0,0,6c31.66,10.21,42.23,20.79,52.44,52.45a3.13,3.13,0,0,0,6,0c10.21-31.66,20.79-42.24,52.45-52.45A3.13,3.13,0,0,0,918.7,442.71Z" />
  ),
  bintang3: (
    <path id="bintang3" className="s04-ied-bulan-9" d="M725.49,519.24c-38-12.26-50.71-25-63-63a3.75,3.75,0,0,0-7.16,0c-12.25,38-25,50.71-63,63a3.75,3.75,0,0,0,0,7.15c38,12.26,50.71,25,63,63a3.76,3.76,0,0,0,7.16,0c12.25-38,25-50.71,63-63A3.75,3.75,0,0,0,725.49,519.24Z" />
  ),
};

/** Isi dari grup pembungkus ber-clip (untuk grup yang hanya punya satu anak <g>). */
export const inner = {

};

/** Nama class yang memberi clip-path pada pembungkus di atas. */
export const clipClass = {

};

/** Elemen ber-id yang bersarang di dalam bagian tingkat-atas. */
export const nested = {

};

/** Anak tanpa id dari grup (mis. kumpulan percikan), diakses lewat indeks. */
export const kids = {

};
