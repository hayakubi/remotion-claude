// File ini dibuat otomatis oleh scripts/svg-to-tsx.mjs dari public/svg/animated/01-LNY-lampion.svg. Jangan diedit manual.
import React from "react";

export const defs = (
  <defs>
    <style>{`.s01-lny-lampion-1,.s01-lny-lampion-12,.s01-lny-lampion-2,.s01-lny-lampion-6,.s01-lny-lampion-9{fill:none;}.s01-lny-lampion-2{stroke:#b03928;}.s01-lny-lampion-12,.s01-lny-lampion-2,.s01-lny-lampion-6,.s01-lny-lampion-9{stroke-linecap:round;stroke-linejoin:round;}.s01-lny-lampion-2,.s01-lny-lampion-6{stroke-width:14.68px;}.s01-lny-lampion-3{clip-path:url(#s01-lny-lampion-clip-path);}.s01-lny-lampion-4{fill:#ea3d33;}.s01-lny-lampion-5{fill:#d93a2f;}.s01-lny-lampion-12,.s01-lny-lampion-6{stroke:#e7493d;}.s01-lny-lampion-7{clip-path:url(#s01-lny-lampion-clip-path-2);}.s01-lny-lampion-8{fill:#ed4137;}.s01-lny-lampion-9{stroke:#fb6847;}.s01-lny-lampion-12,.s01-lny-lampion-9{stroke-width:22.03px;}.s01-lny-lampion-10{fill:#e63933;}.s01-lny-lampion-11{fill:#f04539;}.s01-lny-lampion-13{fill:#febf4e;}`}</style>
    <clipPath id="s01-lny-lampion-clip-path">
      <path className="s01-lny-lampion-1" d="M531.41,923.08h17.21c35.4,27.14,35.54,103.54,35.84,109.73S584,1047,571,1048.59s-14.46-6.73-14.46-6.73-3.73,11.6-18.09,11.4-17.7-8.65-17.7-8.65a17,17,0,0,1-15.53,4.33c-9.44-2.17-11.8-8.66-8.85-34.42S531.41,923.08,531.41,923.08Z" />
    </clipPath>
    <clipPath id="s01-lny-lampion-clip-path-2">
      <path className="s01-lny-lampion-1" d="M543.18,196.25C704,196.25,822,283.05,822,416.05S710.86,651.7,542.25,651.7,258,563.2,258,424,384.72,196.25,543.18,196.25Z" />
    </clipPath>
  </defs>
);

/** Setiap elemen tingkat-atas ber-id pada SVG asli. */
export const parts = {
  pita: (
    <g id="pita">
      <line id="tali-ujung-bawah" className="s01-lny-lampion-2" x1="539.86" y1="868.21" x2="539.86" y2="908.92" />
      <g id="rumbai">
        <g className="s01-lny-lampion-3">
          <path className="s01-lny-lampion-4" d="M531.41,923.08h17.21c35.4,27.14,35.54,103.54,35.84,109.73S584,1047,571,1048.59s-14.46-6.73-14.46-6.73-3.73,11.6-18.09,11.4-17.7-8.65-17.7-8.65a17,17,0,0,1-15.53,4.33c-9.44-2.17-11.8-8.66-8.85-34.42S531.41,923.08,531.41,923.08Z" />
          <path className="s01-lny-lampion-5" d="M516.47,934.29s23.2,26.66,59.19,2.17l-23.8-24-33.25,2.36Z" />
        </g>
      </g>
      <circle id="lingkaran" className="s01-lny-lampion-4" cx="539.95" cy="908.92" r="27.54" />
      <line id="tali-ujung-atas" className="s01-lny-lampion-2" x1="539.86" y1="668.61" x2="539.86" y2="731.34" />
      <g id="ikat-pita">
        <path id="kanan" className="s01-lny-lampion-6" d="M541.09,799.78s9-28.12,41.1-28.52,34.61,17.9,34.61,29.89-9.24,25.37-33.82,25.37S541.09,799.78,541.09,799.78Z" />
        <path id="kiri" className="s01-lny-lampion-6" d="M541.09,799.78s-9-28.12-41.1-28.52-34.61,17.9-34.61,29.89,9.24,25.37,33.82,25.37S541.09,799.78,541.09,799.78Z" />
        <path id="atas" className="s01-lny-lampion-6" d="M541.09,799.78S523,778,520.83,770.43s-3.25-39.09,18.73-39.09,22.86,28.76,22.86,36.58S541.09,799.78,541.09,799.78Z" />
        <path id="bawah" className="s01-lny-lampion-6" d="M541.05,799.78s18.05,21.83,20.26,29.35,3.25,39.08-18.73,39.08-22.86-28.76-22.86-36.58S541.05,799.78,541.05,799.78Z" />
      </g>
    </g>
  ),
  bodyLampion: (
    <g id="body-lampion">
      <g className="s01-lny-lampion-7">
        <path className="s01-lny-lampion-8" d="M543.18,196.25C704,196.25,822,283.05,822,416.05S710.86,651.7,542.25,651.7,258,563.2,258,424,384.72,196.25,543.18,196.25Z" />
        <path className="s01-lny-lampion-9" d="M527,176.17s-92.51,72-92.51,253.7S527,662.32,527,662.32" />
        <path className="s01-lny-lampion-10" d="M488.08,182.09S330,260,330,424s144,238.35,144,238.35S239.12,660,239.12,444,488.08,182.09,488.08,182.09Z" />
        <path className="s01-lny-lampion-9" d="M556.27,176.17s92.51,72,92.51,253.7-92.51,232.45-92.51,232.45" />
        <path className="s01-lny-lampion-11" d="M577.81,182.09S735.92,260,735.92,424,592,662.32,592,662.32,826.77,660,826.77,444,577.81,182.09,577.81,182.09Z" />
        <path className="s01-lny-lampion-10" d="M595.21,182.09S753.32,260,753.32,424s-144,238.35-144,238.35S844.17,660,844.17,444,595.21,182.09,595.21,182.09Z" />
      </g>
    </g>
  ),
  taliAtas: (
    <path id="tali-atas" className="s01-lny-lampion-12" d="M540.79,166S518,125.06,517.19,79s12-52.3,25-52.3,28.52,11.4,26.94,55.45-25.92,70-25.92,70" />
  ),
  tutupKuningBawah: (
    <path id="tutup-kuning-bawah" className="s01-lny-lampion-13" d="M438.23,636.65c-5.09,3.33-7.08,35.7,8.26,50.74,7.87,7.72,51.55,13.33,94.69,13,40.92-.33,81.36-6.23,90.26-13,18.29-13.86,13.85-44.48,11.64-49.38S445,632.23,438.23,636.65Z" />
  ),
  tutupKuningAtas: (
    <path id="tutup-kuning-atas" className="s01-lny-lampion-13" d="M429.09,215.13c3.36,6.72,217.1,4.72,222.61,0S667.82,169.9,636,149.84c-15.19-9.56-54.83-17.55-93.72-16.91-42.69.69-84.69,10.95-97,21.24C421.62,173.83,425.94,208.84,429.09,215.13Z" />
  ),
};

/** Isi dari grup pembungkus ber-clip (untuk grup yang hanya punya satu anak <g>). */
export const inner = {
  bodyLampion: (
    <>
      <path className="s01-lny-lampion-8" d="M543.18,196.25C704,196.25,822,283.05,822,416.05S710.86,651.7,542.25,651.7,258,563.2,258,424,384.72,196.25,543.18,196.25Z" />
      <path className="s01-lny-lampion-9" d="M527,176.17s-92.51,72-92.51,253.7S527,662.32,527,662.32" />
      <path className="s01-lny-lampion-10" d="M488.08,182.09S330,260,330,424s144,238.35,144,238.35S239.12,660,239.12,444,488.08,182.09,488.08,182.09Z" />
      <path className="s01-lny-lampion-9" d="M556.27,176.17s92.51,72,92.51,253.7-92.51,232.45-92.51,232.45" />
      <path className="s01-lny-lampion-11" d="M577.81,182.09S735.92,260,735.92,424,592,662.32,592,662.32,826.77,660,826.77,444,577.81,182.09,577.81,182.09Z" />
      <path className="s01-lny-lampion-10" d="M595.21,182.09S753.32,260,753.32,424s-144,238.35-144,238.35S844.17,660,844.17,444,595.21,182.09,595.21,182.09Z" />
    </>
  ),
};

/** Nama class yang memberi clip-path pada pembungkus di atas. */
export const clipClass = {
  bodyLampion: "s01-lny-lampion-7",
};

/** Elemen ber-id yang bersarang di dalam bagian tingkat-atas. */
export const nested = {
  taliUjungBawah: (
    <line id="tali-ujung-bawah" className="s01-lny-lampion-2" x1="539.86" y1="868.21" x2="539.86" y2="908.92" />
  ),
  rumbai: (
    <g id="rumbai">
      <g className="s01-lny-lampion-3">
        <path className="s01-lny-lampion-4" d="M531.41,923.08h17.21c35.4,27.14,35.54,103.54,35.84,109.73S584,1047,571,1048.59s-14.46-6.73-14.46-6.73-3.73,11.6-18.09,11.4-17.7-8.65-17.7-8.65a17,17,0,0,1-15.53,4.33c-9.44-2.17-11.8-8.66-8.85-34.42S531.41,923.08,531.41,923.08Z" />
        <path className="s01-lny-lampion-5" d="M516.47,934.29s23.2,26.66,59.19,2.17l-23.8-24-33.25,2.36Z" />
      </g>
    </g>
  ),
  lingkaran: (
    <circle id="lingkaran" className="s01-lny-lampion-4" cx="539.95" cy="908.92" r="27.54" />
  ),
  taliUjungAtas: (
    <line id="tali-ujung-atas" className="s01-lny-lampion-2" x1="539.86" y1="668.61" x2="539.86" y2="731.34" />
  ),
  ikatPita: (
    <g id="ikat-pita">
      <path id="kanan" className="s01-lny-lampion-6" d="M541.09,799.78s9-28.12,41.1-28.52,34.61,17.9,34.61,29.89-9.24,25.37-33.82,25.37S541.09,799.78,541.09,799.78Z" />
      <path id="kiri" className="s01-lny-lampion-6" d="M541.09,799.78s-9-28.12-41.1-28.52-34.61,17.9-34.61,29.89,9.24,25.37,33.82,25.37S541.09,799.78,541.09,799.78Z" />
      <path id="atas" className="s01-lny-lampion-6" d="M541.09,799.78S523,778,520.83,770.43s-3.25-39.09,18.73-39.09,22.86,28.76,22.86,36.58S541.09,799.78,541.09,799.78Z" />
      <path id="bawah" className="s01-lny-lampion-6" d="M541.05,799.78s18.05,21.83,20.26,29.35,3.25,39.08-18.73,39.08-22.86-28.76-22.86-36.58S541.05,799.78,541.05,799.78Z" />
    </g>
  ),
  kanan: (
    <path id="kanan" className="s01-lny-lampion-6" d="M541.09,799.78s9-28.12,41.1-28.52,34.61,17.9,34.61,29.89-9.24,25.37-33.82,25.37S541.09,799.78,541.09,799.78Z" />
  ),
  kiri: (
    <path id="kiri" className="s01-lny-lampion-6" d="M541.09,799.78s-9-28.12-41.1-28.52-34.61,17.9-34.61,29.89,9.24,25.37,33.82,25.37S541.09,799.78,541.09,799.78Z" />
  ),
  atas: (
    <path id="atas" className="s01-lny-lampion-6" d="M541.09,799.78S523,778,520.83,770.43s-3.25-39.09,18.73-39.09,22.86,28.76,22.86,36.58S541.09,799.78,541.09,799.78Z" />
  ),
  bawah: (
    <path id="bawah" className="s01-lny-lampion-6" d="M541.05,799.78s18.05,21.83,20.26,29.35,3.25,39.08-18.73,39.08-22.86-28.76-22.86-36.58S541.05,799.78,541.05,799.78Z" />
  ),
};

/** Anak tanpa id dari grup (mis. kumpulan percikan), diakses lewat indeks. */
export const kids = {

};
