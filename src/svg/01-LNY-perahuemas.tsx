// File ini dibuat otomatis oleh scripts/svg-to-tsx.mjs dari public/svg/animated/01-LNY-perahuemas.svg. Jangan diedit manual.
import React from "react";

export const defs = (
  <defs>
    <style>{`.s01-lny-perahuemas-1{fill:#febe48;}.s01-lny-perahuemas-2{fill:#fed379;}.s01-lny-perahuemas-3{fill:#fcb23b;}.s01-lny-perahuemas-4{fill:#febd54;}`}</style>
  </defs>
);

/** Setiap elemen tingkat-atas ber-id pada SVG asli. */
export const parts = {
  bodyEmas: (
    <g id="body-emas">
      <path id="body" className="s01-lny-perahuemas-1" d="M108,364.73C219.35,310.9,317.24,519.29,560.71,537.07S836.1,438,977.9,472.78c111.68,27.41-83.57,507.92-486.55,466S12.68,410.78,108,364.73Z" />
      <path id="cekungan" className="s01-lny-perahuemas-2" d="M147.63,420.81c26.14-39.2,158.89,108.05,387.89,131.31S886.25,487,930,519.54,760.42,702.7,503.27,648.61,120.28,461.84,147.63,420.81Z" />
    </g>
  ),
  buletanEmas: (
    <g id="buletan-emas">
      <path id="body-2" data-name="body" className="s01-lny-perahuemas-3" d="M311.09,509.72c-7.22,26.39,54.71,82.75,193.54,107.37S741.27,600,757.68,572,720.07,398.24,574.39,377.72,330.92,437.22,311.09,509.72Z" />
      <path id="highlight" className="s01-lny-perahuemas-4" d="M421.88,457.74c-9.92-23.3,57.79-61.55,68.39-37.27S429.75,476.2,421.88,457.74Z" />
    </g>
  ),
  sparks: (
    <g id="sparks">
      <path className="s01-lny-perahuemas-1" d="M408.89,308.65C430.63,296.42,392,178.7,339.58,198.31S379.71,325.06,408.89,308.65Z" />
      <path className="s01-lny-perahuemas-1" d="M564.82,282.66c25.7,4.06,69.07-134.73,19.83-143.62S538.83,278.55,564.82,282.66Z" />
      <path className="s01-lny-perahuemas-1" d="M709.81,344.21c-19-21.41,70.44-114.9,97.11-86.17S731.69,368.83,709.81,344.21Z" />
    </g>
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
  body: (
    <path id="body" className="s01-lny-perahuemas-1" d="M108,364.73C219.35,310.9,317.24,519.29,560.71,537.07S836.1,438,977.9,472.78c111.68,27.41-83.57,507.92-486.55,466S12.68,410.78,108,364.73Z" />
  ),
  cekungan: (
    <path id="cekungan" className="s01-lny-perahuemas-2" d="M147.63,420.81c26.14-39.2,158.89,108.05,387.89,131.31S886.25,487,930,519.54,760.42,702.7,503.27,648.61,120.28,461.84,147.63,420.81Z" />
  ),
  body2: (
    <path id="body-2" data-name="body" className="s01-lny-perahuemas-3" d="M311.09,509.72c-7.22,26.39,54.71,82.75,193.54,107.37S741.27,600,757.68,572,720.07,398.24,574.39,377.72,330.92,437.22,311.09,509.72Z" />
  ),
  highlight: (
    <path id="highlight" className="s01-lny-perahuemas-4" d="M421.88,457.74c-9.92-23.3,57.79-61.55,68.39-37.27S429.75,476.2,421.88,457.74Z" />
  ),
};

/** Anak tanpa id dari grup (mis. kumpulan percikan), diakses lewat indeks. */
export const kids = {
  sparks: [
    (
      <path className="s01-lny-perahuemas-1" d="M408.89,308.65C430.63,296.42,392,178.7,339.58,198.31S379.71,325.06,408.89,308.65Z" />
    ),
    (
      <path className="s01-lny-perahuemas-1" d="M564.82,282.66c25.7,4.06,69.07-134.73,19.83-143.62S538.83,278.55,564.82,282.66Z" />
    ),
    (
      <path className="s01-lny-perahuemas-1" d="M709.81,344.21c-19-21.41,70.44-114.9,97.11-86.17S731.69,368.83,709.81,344.21Z" />
    ),
  ],
};
