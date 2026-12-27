// Mengubah setiap file di public/svg/*.svg menjadi modul TSX di src/svg/.
// Setiap elemen tingkat-atas yang punya id (mis. "tutup-atas") diekspor sebagai
// bagian terpisah supaya bisa dianimasikan sendiri-sendiri.
//
// Pakai: npm run svg:generate
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const inDir = join(root, "public", "svg", "animated");
const outDir = join(root, "src", "svg");
mkdirSync(outDir, { recursive: true });

const parseAttrs = (s) => {
  const attrs = [];
  const re = /([\w:-]+)="([^"]*)"/g;
  let m;
  while ((m = re.exec(s))) attrs.push([m[1], m[2]]);
  return attrs;
};

const parse = (raw) => {
  // Buang deklarasi XML dan komentar (mis. keluaran Adobe Illustrator).
  const src = raw.replace(/<\?[\s\S]*?\?>/g, "").replace(/<!--[\s\S]*?-->/g, "");
  const rootNode = { tag: "root", attrs: [], children: [] };
  const stack = [rootNode];
  const re = /<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(src))) {
    if (m[5] !== undefined) {
      if (m[5].trim()) stack[stack.length - 1].children.push({ text: m[5] });
      continue;
    }
    const [, close, tag, attrStr, self] = m;
    if (close) {
      stack.pop();
      continue;
    }
    const node = { tag, attrs: parseAttrs(attrStr), children: [] };
    stack[stack.length - 1].children.push(node);
    if (!self) stack.push(node);
  }
  return rootNode;
};

const reactAttr = (name) => {
  if (name === "class") return "className";
  if (name.startsWith("data-") || name.startsWith("aria-")) return name;
  return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
};

const ser = (node, pad) => {
  if (node.text !== undefined) return "";
  if (node.tag === "title") return "";
  const attrs = node.attrs
    .filter(([k]) => !k.startsWith("xmlns"))
    .map(([k, v]) => {
      if (k === "xlink:href") return `xlinkHref="${v}"`;
      if (k === "style" && node.tag !== "style") {
        const o = v
          .split(";")
          .map((d) => d.trim())
          .filter(Boolean)
          .map((d) => {
            const [prop, ...rest] = d.split(":");
            return `${JSON.stringify(prop.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase()))}: ${JSON.stringify(rest.join(":").trim())}`;
          })
          .join(", ");
        return `style={{ ${o} }}`;
      }
      return `${reactAttr(k)}="${v}"`;
    })
    .join(" ");
  const open = `<${node.tag}${attrs ? " " + attrs : ""}`;
  if (node.tag === "style") {
    const css = node.children.map((c) => c.text ?? "").join("");
    return `${pad}${open}>{\`${css}\`}</style>`;
  }
  const kids = node.children.map((c) => ser(c, pad + "  ")).filter(Boolean);
  if (!kids.length) return `${pad}${open} />`;
  return `${pad}${open}>\n${kids.join("\n")}\n${pad}</${node.tag}>`;
};

const camel = (id) => id.replace(/[-_ ]+(.)/g, (_, c) => c.toUpperCase());
const attrOf = (n, k) => n.attrs.find(([a]) => a === k)?.[1];

for (const file of readdirSync(inDir).filter((f) => f.endsWith(".svg"))) {
  const name = basename(file, ".svg");
  // Prefix kelas CSS harus diawali huruf (nama seperti "01-LNY-x" akan membuat aturan fill tidak valid).
  const lower = name.toLowerCase();
  const prefix = /^[a-z]/.test(lower) ? lower : "s" + lower;
  let src = readFileSync(join(inDir, file), "utf8");

  // Awali class dan id supaya tidak bentrok antar-SVG.
  src = src
    .replace(/cls-/g, `${prefix}-`)
    .replace(/id="clip-path/g, `id="${prefix}-clip-path`)
    .replace(/url\(#clip-path/g, `url(#${prefix}-clip-path`);

  const svg = parse(src).children.find((c) => c.tag === "svg");
  let defs = svg.children.find((c) => c.tag === "defs") ?? { tag: "defs", attrs: [], children: [] };
  // Keluaran Illustrator menaruh <style> langsung di bawah <svg>; masukkan ke defs.
  const topStyles = svg.children.filter((c) => c.tag === "style");
  if (topStyles.length) defs = { ...defs, children: [...topStyles, ...defs.children] };
  // Jika root hanya berisi satu <g> tanpa id (grup pembungkus ber-clip), anak-anaknya dianggap tingkat-atas.
  const topEls = svg.children.filter((c) => c.tag && c.tag !== "defs" && c.tag !== "title" && c.tag !== "style");
  const scope = topEls.length === 1 && topEls[0].tag === "g" && !attrOf(topEls[0], "id") ? topEls[0] : svg;
  const topFiltered = scope.children.filter((c) => c.tag && c.tag !== "defs" && c.tag !== "title" && c.tag !== "style");
  // Elemen tingkat-atas tanpa id (hanya bila tidak ada pembungkus) tetap diekspor sebagai layerN (nomor urut di SVG),
  // supaya lapisan seperti latar/siluet tanpa id tidak hilang.
  const parts = topFiltered.filter((c) => attrOf(c, "id") || scope === svg);
  const keyOf = (p) => (attrOf(p, "id") ? camel(attrOf(p, "id")) : "layer" + (topFiltered.indexOf(p) + 1));

  const partLines = [];
  const innerLines = [];
  const clipLines = [];
  for (const p of parts) {
    const key = keyOf(p);
    partLines.push(`  ${key}: (\n${ser(p, "    ")}\n  ),`);
    const elKids = p.children.filter((c) => c.tag);
    if (p.tag === "g" && elKids.length === 1 && elKids[0].tag === "g" && attrOf(elKids[0], "class")) {
      const w = elKids[0];
      const inner = w.children.map((c) => ser(c, "      ")).filter(Boolean).join("\n");
      innerLines.push(`  ${key}: (\n    <>\n${inner}\n    </>\n  ),`);
      clipLines.push(`  ${key}: "${attrOf(w, "class")}",`);
    }
  }

  // Elemen ber-id yang bersarang, dan "anak tanpa id" dari grup (mis. kumpulan percikan).
  const used = new Set(parts.map((p) => keyOf(p)));
  const nestedNodes = [];
  const collect = (node) => {
    for (const c of node.children.filter((x) => x.tag)) {
      if (attrOf(c, "id")) nestedNodes.push(c);
      collect(c);
    }
  };
  // Bagian ber-id dikumpulkan lebih dulu agar penamaan nested lama tidak bergeser oleh lapisan tanpa id.
  parts.filter((p) => attrOf(p, "id")).forEach(collect);
  parts.filter((p) => !attrOf(p, "id")).forEach(collect);
  const nestedLines = [];
  const kidsLines = [];
  const addKids = (node, key) => {
    const els = node.children.filter((x) => x.tag && x.tag !== "title");
    if (els.length >= 2 && els.every((c) => !attrOf(c, "id") && c.tag !== "g")) {
      kidsLines.push(`  ${key}: [\n${els.map((c) => `    (\n${ser(c, "      ")}\n    ),`).join("\n")}\n  ],`);
    }
  };
  parts.forEach((p) => addKids(p, keyOf(p)));
  // Anak tanpa id di dalam grup pembungkus (urutannya dipertahankan), agar tidak hilang saat grup dibuka.
  if (scope !== svg) {
    const anon = scope.children.filter((c) => c.tag && c.tag !== "title" && !attrOf(c, "id"));
    if (anon.length) kidsLines.push(`  root: [\n${anon.map((c) => `    (\n${ser(c, "      ")}\n    ),`).join("\n")}\n  ],`);
  }
  for (const n of nestedNodes) {
    let key = camel(attrOf(n, "id"));
    for (let i = 2; used.has(key); i++) key = camel(attrOf(n, "id")) + i;
    used.add(key);
    nestedLines.push(`  ${key}: (\n${ser(n, "    ")}\n  ),`);
    addKids(n, key);
  }

  const out = `// File ini dibuat otomatis oleh scripts/svg-to-tsx.mjs dari public/svg/animated/${file}. Jangan diedit manual.
import React from "react";

export const defs = (
${ser(defs, "  ")}
);

/** Setiap elemen tingkat-atas ber-id pada SVG asli. */
export const parts = {
${partLines.join("\n")}
};

/** Isi dari grup pembungkus ber-clip (untuk grup yang hanya punya satu anak <g>). */
export const inner = {
${innerLines.join("\n")}
};

/** Nama class yang memberi clip-path pada pembungkus di atas. */
export const clipClass = {
${clipLines.join("\n")}
};

/** Elemen ber-id yang bersarang di dalam bagian tingkat-atas. */
export const nested = {
${nestedLines.join("\n")}
};

/** Anak tanpa id dari grup (mis. kumpulan percikan), diakses lewat indeks. */
export const kids = {
${kidsLines.join("\n")}
};
`;
  writeFileSync(join(outDir, `${name}.tsx`), out);
  console.log(`✓ src/svg/${name}.tsx  (${parts.length} bagian: ${parts.map((p) => camel(attrOf(p, "id"))).join(", ")})`);
}
