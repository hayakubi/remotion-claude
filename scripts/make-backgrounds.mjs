// Membuat latar pastel per objek dari warna dominan ilustrasinya.
//   node scripts/make-backgrounds.mjs  ->  src/backgrounds.ts
// Warna dominan = warna isi paling sering (abaikan putih dan cokelat-gelap garis).
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const inDir = "public/svg/animated";
const hex = (n) => n.toString(16).padStart(2, "0");
const parse = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = ([r, g, b]) => (0.299 * r + 0.587 * g + 0.114 * b) / 255;
const mix = ([r, g, b], t) => [r, g, b].map((c) => Math.round(c + (255 - c) * t));
const css = (c) => `#${c.map(hex).join("")}`;

// Set Chinese New Year: latar utama biru tua (kontras dengan merah dan emas), dan varian krem untuk overlay teks.
const CNY_NAVY = "radial-gradient(circle at 50% 46%, #22305C 0%, #0E1530 100%)";
const CNY_IVORY = "#FBF4E2";

const out = {};
for (const file of readdirSync(inDir).filter((f) => f.endsWith(".svg")).sort()) {
  const id = basename(file, ".svg");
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
  const center = css(mix(base, 0.82));
  const edge = css(mix(base, 0.5));
  // Set Chinese New Year memakai latar navy (varian krem untuk overlay teks).
  out[id] = id.startsWith("01-LNY-") ? CNY_NAVY : `radial-gradient(circle at 50% 46%, ${center} 0%, ${edge} 100%)`;
}

for (const id of Object.keys(out).filter((k) => k.startsWith("01-LNY-"))) out[`${id}-krem`] = CNY_IVORY;

const lines = Object.entries(out).map(([k, v]) => `  "${k}": "${v}",`).join("\n");
writeFileSync(
  "src/backgrounds.ts",
  `// File ini dibuat otomatis oleh scripts/make-backgrounds.mjs. Jangan diedit manual.\n` +
    `/** Latar pastel per objek, diambil dari warna dominan ilustrasinya. */\n` +
    `export const BACKGROUNDS: Record<string, string> = {\n${lines}\n};\n`,
);
console.log(`✓ src/backgrounds.ts (${Object.keys(out).length} latar)`);
