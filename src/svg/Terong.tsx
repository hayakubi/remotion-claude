// File ini dibuat otomatis oleh scripts/svg-to-tsx.mjs dari public/svg/animated/Terong.svg. Jangan diedit manual.
import React from "react";

export const defs = (
  <defs>
    <style>{`.terong-1,.terong-7{fill:none;}.terong-2{clip-path:url(#terong-clip-path);}.terong-3{fill:#875191;}.terong-4{fill:#7c4987;}.terong-5{fill:#be8bbd;}.terong-6{fill:#4a301f;}.terong-7{stroke:#4a301f;stroke-linecap:round;stroke-linejoin:round;stroke-width:17.35px;}.terong-8{fill:#64a653;}`}</style>
    <clipPath id="terong-clip-path">
      <path className="terong-1" d="M581.29,208.63s-27.88,112.1-204.5,219.93S118.38,679.53,163,871s290,230.52,449.9,117.12S854.11,735.3,882.47,326.31C882.47,326.31,886.18,170.9,581.29,208.63Z" />
    </clipPath>
  </defs>
);

/** Setiap elemen tingkat-atas ber-id pada SVG asli. */
export const parts = {
  body: (
    <g id="body">
      <g className="terong-2">
        <path className="terong-3" d="M581.29,208.63s-27.88,112.1-204.5,219.93S118.38,679.53,163,871s290,230.52,449.9,117.12S854.11,735.3,882.47,326.31C882.47,326.31,886.18,170.9,581.29,208.63Z" />
        <path className="terong-4" d="M548.29,251s9.3,32.54,60.42,30.21,115-24.86,129.68-90.39-168.72,11.89-168.72,11.89Z" />
        <path className="terong-4" d="M793.46,379.75c33.51,56.74,9.06,131.07,9.06,131.07L827.62,453s32.07,70.41,33.46,162.43c0,0,55.78-227.27,40.44-301.17s-112.94-122.7-112.94-122.7S731.28,274.48,793.46,379.75Z" />
        <path className="terong-4" d="M847.6,602.5s-14.22,58.44-83.1,154.18-119.07,77.16-122.79,158,117.13,26,160.81-77.16S847.6,602.5,847.6,602.5Z" />
      </g>
    </g>
  ),
  highlight: (
    <g id="highlight">
      <path className="terong-5" d="M335.28,516.46A205,205,0,0,0,237.64,644.2c-6.95,27,34.88,38.59,41.83,11.53,11.26-43.84,38.37-79.42,77.7-101.82C381.43,540.1,359.6,502.61,335.28,516.46Z" />
      <path className="terong-5" d="M241.08,688.52c-27.91,0-28,43.38,0,43.38S269,688.52,241.08,688.52Z" />
    </g>
  ),
  face: (
    <g id="face">
      <ellipse id="mata-kiri" className="terong-6" cx="439.65" cy="588.9" rx="24.4" ry="29.28" />
      <ellipse id="mata-kanan" className="terong-6" cx="663.79" cy="606.68" rx="24.4" ry="29.28" />
      <path id="mulut" className="terong-7" d="M505.19,632.13s3.83,30,35.55,33.46,49.5-25.1,49.5-25.1" />
    </g>
  ),
  batangDaun: (
    <path id="batang-daun" className="terong-8" d="M676.11,240.79c5.36-2.57-20,78.08,15.8,103.18s106.9-53.92,106.9-53.92,11.61,43.69,49.26,75.3,71.11,26.49,79,11.62-11.15-28.35-13-60-.47-134.78-70.65-180.8c0,0,32.07-58.56,31.61-76.22s-45.55-41.36-60-26.95-37.18,71.57-37.18,71.57-66.46-10.22-112.47,16.73-50.2,43.23-82.27,56.24-38.11,5.58-47.87,18.13S555.73,298.42,676.11,240.79Z" />
  ),
};

/** Isi dari grup pembungkus ber-clip (untuk grup yang hanya punya satu anak <g>). */
export const inner = {
  body: (
    <>
      <path className="terong-3" d="M581.29,208.63s-27.88,112.1-204.5,219.93S118.38,679.53,163,871s290,230.52,449.9,117.12S854.11,735.3,882.47,326.31C882.47,326.31,886.18,170.9,581.29,208.63Z" />
      <path className="terong-4" d="M548.29,251s9.3,32.54,60.42,30.21,115-24.86,129.68-90.39-168.72,11.89-168.72,11.89Z" />
      <path className="terong-4" d="M793.46,379.75c33.51,56.74,9.06,131.07,9.06,131.07L827.62,453s32.07,70.41,33.46,162.43c0,0,55.78-227.27,40.44-301.17s-112.94-122.7-112.94-122.7S731.28,274.48,793.46,379.75Z" />
      <path className="terong-4" d="M847.6,602.5s-14.22,58.44-83.1,154.18-119.07,77.16-122.79,158,117.13,26,160.81-77.16S847.6,602.5,847.6,602.5Z" />
    </>
  ),
};

/** Nama class yang memberi clip-path pada pembungkus di atas. */
export const clipClass = {
  body: "terong-2",
};

/** Elemen ber-id yang bersarang di dalam bagian tingkat-atas. */
export const nested = {
  mataKiri: (
    <ellipse id="mata-kiri" className="terong-6" cx="439.65" cy="588.9" rx="24.4" ry="29.28" />
  ),
  mataKanan: (
    <ellipse id="mata-kanan" className="terong-6" cx="663.79" cy="606.68" rx="24.4" ry="29.28" />
  ),
  mulut: (
    <path id="mulut" className="terong-7" d="M505.19,632.13s3.83,30,35.55,33.46,49.5-25.1,49.5-25.1" />
  ),
};

/** Anak tanpa id dari grup (mis. kumpulan percikan), diakses lewat indeks. */
export const kids = {
  highlight: [
    (
      <path className="terong-5" d="M335.28,516.46A205,205,0,0,0,237.64,644.2c-6.95,27,34.88,38.59,41.83,11.53,11.26-43.84,38.37-79.42,77.7-101.82C381.43,540.1,359.6,502.61,335.28,516.46Z" />
    ),
    (
      <path className="terong-5" d="M241.08,688.52c-27.91,0-28,43.38,0,43.38S269,688.52,241.08,688.52Z" />
    ),
  ],
};
