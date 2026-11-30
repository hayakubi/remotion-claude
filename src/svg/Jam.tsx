// File ini dibuat otomatis oleh scripts/svg-to-tsx.mjs dari public/svg/animated/Jam.svg. Jangan diedit manual.
import React from "react";

export const defs = (
  <defs>
    <style>{`.jam-1,.jam-7{fill:none;}.jam-2{fill:#f73c31;}.jam-3{fill:#fd5b47;}.jam-4{clip-path:url(#jam-clip-path);}.jam-5{fill:#fee1b7;}.jam-6{fill:#feefd9;}.jam-7{stroke:#f73c31;stroke-linecap:round;stroke-linejoin:round;stroke-width:17.87px;}.jam-8{fill:#6d3d2d;}.jam-9{fill:#ffc036;}`}</style>
    <clipPath id="jam-clip-path">
      <circle className="jam-1" cx="504.87" cy="612.43" r="331.15" />
    </clipPath>
  </defs>
);

/** Setiap elemen tingkat-atas ber-id pada SVG asli. */
export const parts = {
  bodyJam: (
    <g id="body-jam">
      <circle className="jam-2" cx="504.87" cy="612.43" r="405.8" />
      <g id="highlight-body">
        <path className="jam-3" d="M165.11,437.6c-23,0-23,35.73,0,35.73S188.14,437.6,165.11,437.6Z" />
        <path className="jam-3" d="M407.08,247.77c-106.69,9.5-171.37,74.16-231.77,156.65-13.6,18.57,17.39,36.42,30.85,18,52-71,108.3-130.7,200.92-138.95C429.8,281.48,430,245.73,407.08,247.77Z" />
      </g>
    </g>
  ),
  mukaJam: (
    <g id="muka-jam">
      <g className="jam-4">
        <circle className="jam-5" cx="504.87" cy="612.43" r="331.15" />
        <circle className="jam-6" cx="515.11" cy="625.35" r="322.5" />
      </g>
    </g>
  ),
  labelAngka: (
    <g id="label-angka">
      <line className="jam-7" x1="799.63" y1="612.43" x2="760.51" y2="612.43" />
      <line className="jam-7" x1="249.2" y1="612.43" x2="215.35" y2="612.43" />
      <line className="jam-7" x1="507.54" y1="356.87" x2="507.54" y2="320.24" />
      <line className="jam-7" x1="507.54" y1="904.61" x2="507.54" y2="867.99" />
      <line className="jam-7" x1="760.51" y1="466.38" x2="726.92" y2="485.76" />
      <line className="jam-7" x1="284.13" y1="741.33" x2="254.47" y2="758.48" />
      <line className="jam-7" x1="653.58" y1="359.46" x2="634.65" y2="392.15" />
      <line className="jam-7" x1="379" y1="834.94" x2="361.4" y2="865.4" />
      <line className="jam-7" x1="653.58" y1="865.4" x2="634.65" y2="832.71" />
      <line className="jam-7" x1="379" y1="389.92" x2="361.4" y2="359.46" />
      <line className="jam-7" x1="760.51" y1="758.48" x2="726.92" y2="739.09" />
      <line className="jam-7" x1="284.13" y1="483.53" x2="254.47" y2="466.38" />
    </g>
  ),
  jarumJam: (
    <g id="jarum-jam">
      <circle id="lingkaran-tengah" className="jam-8" cx="506.17" cy="612.43" r="38.89" />
      <path id="jarum-pendek" className="jam-8" d="M507,613.87c-1.86,2.12-5.19,2.1-7.92,2.1a16,16,0,0,1-8.21-2.26l-121-72.05A8.93,8.93,0,0,1,379,526.31l118.28,70.41S515,604.74,507,613.87Z" />
      <g id="jarum-panjang">
        <path className="jam-8" d="M507,613.87c5.75,0,8.11-8.19,8.11-13.94V417.84a8.94,8.94,0,0,0-17.87,0V596.72S496,613.87,507,613.87Z" />
        <path className="jam-8" d="M526.74,415l-14.41-25A7.11,7.11,0,0,0,500,390L485.6,415a7.1,7.1,0,0,0,6.16,10.65h28.83A7.1,7.1,0,0,0,526.74,415Z" />
      </g>
    </g>
  ),
  sparks: (
    <g id="sparks">
      <path className="jam-9" d="M726.91,200.41C701.07,195.15,705.85,54,755.14,62.11S752.75,205.67,726.91,200.41Z" />
      <path className="jam-9" d="M806.35,247.78c-16.6-15,91.87-154.56,121.06-120.59S830.75,269.8,806.35,247.78Z" />
      <path className="jam-9" d="M864.25,316.69C859.46,290.37,972.4,249,980.53,289.9S869,343,864.25,316.69Z" />
    </g>
  ),
};

/** Isi dari grup pembungkus ber-clip (untuk grup yang hanya punya satu anak <g>). */
export const inner = {
  mukaJam: (
    <>
      <circle className="jam-5" cx="504.87" cy="612.43" r="331.15" />
      <circle className="jam-6" cx="515.11" cy="625.35" r="322.5" />
    </>
  ),
};

/** Nama class yang memberi clip-path pada pembungkus di atas. */
export const clipClass = {
  mukaJam: "jam-4",
};

/** Elemen ber-id yang bersarang di dalam bagian tingkat-atas. */
export const nested = {
  highlightBody: (
    <g id="highlight-body">
      <path className="jam-3" d="M165.11,437.6c-23,0-23,35.73,0,35.73S188.14,437.6,165.11,437.6Z" />
      <path className="jam-3" d="M407.08,247.77c-106.69,9.5-171.37,74.16-231.77,156.65-13.6,18.57,17.39,36.42,30.85,18,52-71,108.3-130.7,200.92-138.95C429.8,281.48,430,245.73,407.08,247.77Z" />
    </g>
  ),
  lingkaranTengah: (
    <circle id="lingkaran-tengah" className="jam-8" cx="506.17" cy="612.43" r="38.89" />
  ),
  jarumPendek: (
    <path id="jarum-pendek" className="jam-8" d="M507,613.87c-1.86,2.12-5.19,2.1-7.92,2.1a16,16,0,0,1-8.21-2.26l-121-72.05A8.93,8.93,0,0,1,379,526.31l118.28,70.41S515,604.74,507,613.87Z" />
  ),
  jarumPanjang: (
    <g id="jarum-panjang">
      <path className="jam-8" d="M507,613.87c5.75,0,8.11-8.19,8.11-13.94V417.84a8.94,8.94,0,0,0-17.87,0V596.72S496,613.87,507,613.87Z" />
      <path className="jam-8" d="M526.74,415l-14.41-25A7.11,7.11,0,0,0,500,390L485.6,415a7.1,7.1,0,0,0,6.16,10.65h28.83A7.1,7.1,0,0,0,526.74,415Z" />
    </g>
  ),
};

/** Anak tanpa id dari grup (mis. kumpulan percikan), diakses lewat indeks. */
export const kids = {
  labelAngka: [
    (
      <line className="jam-7" x1="799.63" y1="612.43" x2="760.51" y2="612.43" />
    ),
    (
      <line className="jam-7" x1="249.2" y1="612.43" x2="215.35" y2="612.43" />
    ),
    (
      <line className="jam-7" x1="507.54" y1="356.87" x2="507.54" y2="320.24" />
    ),
    (
      <line className="jam-7" x1="507.54" y1="904.61" x2="507.54" y2="867.99" />
    ),
    (
      <line className="jam-7" x1="760.51" y1="466.38" x2="726.92" y2="485.76" />
    ),
    (
      <line className="jam-7" x1="284.13" y1="741.33" x2="254.47" y2="758.48" />
    ),
    (
      <line className="jam-7" x1="653.58" y1="359.46" x2="634.65" y2="392.15" />
    ),
    (
      <line className="jam-7" x1="379" y1="834.94" x2="361.4" y2="865.4" />
    ),
    (
      <line className="jam-7" x1="653.58" y1="865.4" x2="634.65" y2="832.71" />
    ),
    (
      <line className="jam-7" x1="379" y1="389.92" x2="361.4" y2="359.46" />
    ),
    (
      <line className="jam-7" x1="760.51" y1="758.48" x2="726.92" y2="739.09" />
    ),
    (
      <line className="jam-7" x1="284.13" y1="483.53" x2="254.47" y2="466.38" />
    ),
  ],
  sparks: [
    (
      <path className="jam-9" d="M726.91,200.41C701.07,195.15,705.85,54,755.14,62.11S752.75,205.67,726.91,200.41Z" />
    ),
    (
      <path className="jam-9" d="M806.35,247.78c-16.6-15,91.87-154.56,121.06-120.59S830.75,269.8,806.35,247.78Z" />
    ),
    (
      <path className="jam-9" d="M864.25,316.69C859.46,290.37,972.4,249,980.53,289.9S869,343,864.25,316.69Z" />
    ),
  ],
  highlightBody: [
    (
      <path className="jam-3" d="M165.11,437.6c-23,0-23,35.73,0,35.73S188.14,437.6,165.11,437.6Z" />
    ),
    (
      <path className="jam-3" d="M407.08,247.77c-106.69,9.5-171.37,74.16-231.77,156.65-13.6,18.57,17.39,36.42,30.85,18,52-71,108.3-130.7,200.92-138.95C429.8,281.48,430,245.73,407.08,247.77Z" />
    ),
  ],
  jarumPanjang: [
    (
      <path className="jam-8" d="M507,613.87c5.75,0,8.11-8.19,8.11-13.94V417.84a8.94,8.94,0,0,0-17.87,0V596.72S496,613.87,507,613.87Z" />
    ),
    (
      <path className="jam-8" d="M526.74,415l-14.41-25A7.11,7.11,0,0,0,500,390L485.6,415a7.1,7.1,0,0,0,6.16,10.65h28.83A7.1,7.1,0,0,0,526.74,415Z" />
    ),
  ],
};
