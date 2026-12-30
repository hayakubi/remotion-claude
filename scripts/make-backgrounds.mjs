// Membuat latar per objek dan palet ornamen Chinese New Year.
//   node scripts/make-backgrounds.mjs  ->  src/backgrounds.ts
// Objek buah dan sayur: latar gradasi pastel dari warna dominan SVG.
// Set LNY (01-LNY-*): palet dari empat referensi (navy, krem, hijau giok, marun).
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const inDir = "public/svg/animated";
const hex = (n) => n.toString(16).padStart(2, "0");
const parse = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = ([r, g, b]) => (0.299 * r + 0.587 * g + 0.114 * b) / 255;
const mix = ([r, g, b], t) => [r, g, b].map((c) => Math.round(c + (255 - c) * t));
const css = (c) => `#${c.map(hex).join("")}`;

const LNY_PALETTES = {
  navy: { kind: "navy", background: "radial-gradient(circle at 50% 46%, #22305C 0%, #0E1530 100%)", accent: "#E7B95A", soft: "#8FA0C9" },
  krem: { kind: "krem", background: "radial-gradient(circle at 50% 46%, #FFF9EA 0%, #F1DFB4 100%)", accent: "#B98322", soft: "#E9D3A0" },
  hijau: { kind: "hijau", background: "radial-gradient(circle at 50% 46%, #2B6B50 0%, #0F2B20 100%)", accent: "#E8C46A", soft: "#7FB08F" },
  marun: { kind: "marun", background: "radial-gradient(circle at 50% 46%, #93202F 0%, #4A0A14 100%)", accent: "#E9BE62", soft: "#C0606A" },
};
const LNY_MAP = {
  "01-LNY-angpao": "hijau",
  "01-LNY-awan": "marun",
  "01-LNY-barongsai": "navy",
  "01-LNY-bunga": "krem",
  "01-LNY-coin": "hijau",
  "01-LNY-gapura": "navy",
  "01-LNY-ikan": "hijau",
  "01-LNY-jeruk": "marun",
  "01-LNY-kambing1": "navy",
  "01-LNY-kambing2": "hijau",
  "01-LNY-kambing3": "navy",
  "01-LNY-kambing4": "marun",
  "01-LNY-kantong": "hijau",
  "01-LNY-kembangapi": "navy",
  "01-LNY-kendang": "hijau",
  "01-LNY-kipas": "navy",
  "01-LNY-lampion": "navy",
  "01-LNY-perahuemas": "marun",
  "01-LNY-petasan": "hijau",
  "01-LNY-vasbunga": "krem",
};

// Latar Imlek (03-lnybg-*): ornamen emas di atas palet LNY.
const LNYBG_MAP = { awan1: "krem", awan2: "hijau", lampion: "navy", spark: "marun" };

// Set Valentine (02-val-*): palet merah muda dan ungu.
const VAL_BG = {
  plum: "radial-gradient(circle at 50% 46%, #6B2346 0%, #2B0D22 100%)",
  blush: "radial-gradient(circle at 50% 46%, #FFF4F3 0%, #F8D3D8 100%)",
  night: "radial-gradient(circle at 50% 46%, #2D3263 0%, #12163A 100%)",
};
const VAL_MAP = {
  "02-val-balon": "night",
  "02-val-beruang": "plum",
  "02-val-botol": "plum",
  "02-val-cake": "night",
  "02-val-choco": "blush",
  "02-val-cupid": "night",
  "02-val-gift": "night",
  "02-val-giftbox": "plum",
  "02-val-heart1": "blush",
  "02-val-heart2": "plum",
  "02-val-heart3": "night",
  "02-val-heart4": "plum",
  "02-val-kacamata": "night",
  "02-val-kalender": "plum",
  "02-val-kelinci": "night",
  "02-val-kucing": "plum",
  "02-val-mawar": "night",
  "02-val-mawar2": "plum",
  "02-val-penguin": "blush",
  "02-val-permen": "night",
  "02-val-pita": "night",
  "05-val-bag": "night",
  "05-val-buket": "night",
  "05-val-burung": "night",
  "05-val-cincin": "night",
  "05-val-gembok": "night",
  "05-val-hati": "night",
  "05-val-kunci": "plum",
  "05-val-panah": "plum",
  "02-val-surat1": "plum",
  "02-val-surat2": "night",
  "02-val-toples": "plum",
};

// Set Idul Fitri (04-ied-*): hijau zamrud, biru malam, krem.
const IED_BG = {
  emerald: "radial-gradient(circle at 50% 46%, #1F6F58 0%, #0A2F27 100%)",
  midnight: "radial-gradient(circle at 50% 46%, #26407A 0%, #0C1535 100%)",
  cream: "radial-gradient(circle at 50% 46%, #FFF7E0 0%, #F3DCA6 100%)",
  dusk: "radial-gradient(circle at 50% 46%, #6A4590 0%, #231443 100%)",
};
const IED_MAP = {
  "04-ied-bulan": "emerald",
  "04-ied-bulanbintang": "midnight",
  "04-ied-ketupat": "cream",
  "04-ied-lentera": "emerald",
  "04-ied-majid1": "midnight",
  "04-ied-masjid2": "dusk",
  "04-ied-masjid3": "midnight",
  "04-ied-muslim": "midnight",
  "04-ied-muslimah": "dusk",
  "04-ied-pohon": "cream",
  "04-ied-surat": "emerald",
  "04-ied-unta": "midnight",
};

const out = {};
for (const file of readdirSync(inDir).filter((f) => f.endsWith(".svg")).sort()) {
  const id = basename(file, ".svg");
  if (id.startsWith("01-LNY-")) {
    out[id] = LNY_PALETTES[LNY_MAP[id] ?? "navy"].background;
    continue;
  }
  if (id.startsWith("03-lnybg-")) {
    out[id] = LNY_PALETTES[LNYBG_MAP[id.slice(9).split("_")[0]] ?? "marun"].background;
    continue;
  }
  if (/^0[25]-val-/.test(id)) {
    out[id] = VAL_BG[VAL_MAP[id] ?? "plum"];
    continue;
  }
  if (id.startsWith("04-ied-")) {
    out[id] = IED_BG[IED_MAP[id] ?? "emerald"];
    continue;
  }
  const src = readFileSync(join(inDir, file), "utf8");
  const counts = new Map();
  for (const m of src.matchAll(/(?:fill:|fill="|stop-color[:=]"?)\s*#([0-9a-fA-F]{6})/g)) {
    const h = m[1].toLowerCase();
    counts.set(h, (counts.get(h) ?? 0) + 1);
  }
  const ranked = [...counts.entries()]
    .map(([h, n]) => ({ rgb: parse(h), n }))
    .filter(({ rgb }) => lum(rgb) > 0.2 && lum(rgb) < 0.9)
    .sort((a, b) => b.n - a.n);
  const base = ranked[0]?.rgb ?? [200, 200, 200];
  out[id] = `radial-gradient(circle at 50% 46%, ${css(mix(base, 0.82))} 0%, ${css(mix(base, 0.5))} 100%)`;
}

const themeLines = Object.entries(LNY_MAP)
  .map(([id, p]) => `  "${id}": { kind: "${LNY_PALETTES[p].kind}", background: "${LNY_PALETTES[p].background}", accent: "${LNY_PALETTES[p].accent}", soft: "${LNY_PALETTES[p].soft}" },`)
  .join("\n");
const lines = Object.entries(out).map(([k, v]) => `  "${k}": "${v}",`).join("\n");
writeFileSync(
  "src/backgrounds.ts",
  `// File ini dibuat otomatis oleh scripts/make-backgrounds.mjs. Jangan diedit manual.\n` +
    `export type LnyTheme = { kind: \"navy\" | \"krem\" | \"hijau\" | \"marun\"; background: string; accent: string; soft: string };\n\n` +
    `/** Palet tiap objek LNY: latar, warna aksen ornamen, dan warna lembut. */\n` +
    `export const LNY_THEMES: Record<string, LnyTheme> = {\n${themeLines}\n};\n\n` +
    `/** Latar per objek. */\nexport const BACKGROUNDS: Record<string, string> = {\n${lines}\n};\n`,
);
console.log(`✓ src/backgrounds.ts (${Object.keys(out).length} latar)`);
