// Render semua komposisi untuk microstock.
//   npm run render:solid  -> out/<Id>.mp4  (H.264, latar gradasi)
//   npm run render:alpha  -> out/<Id>_alpha.mov  (ProRes 4444, latar transparan)
//   npm run render:white  -> out/<Id>_white.mp4  (H.264, latar putih polos, tanpa bayangan; untuk Pinterest)
//   npm run render:alpha4k24  -> out/<Id>_alpha_4k24.mov  (alpha, 3840x2160, 24 fps)
//   npm run render:alpha1080  -> out/<Id>_alpha_1080.mov  (alpha, 1920x1080, 30 fps)
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

const mode = process.argv[2] ?? "solid";
const ids = [
  "LNYAngpao", "LNYAwan", "LNYBarongsai", "LNYBunga", "LNYCoin",
  "LNYGapura", "LNYIkan", "LNYJeruk", "LNYKambing1", "LNYKambing2",
  "LNYKambing3", "LNYKambing4", "LNYKantong", "LNYKembangapi", "LNYKendang",
  "LNYKipas", "LNYLampion", "LNYPerahuemas", "LNYPetasan", "LNYVasbunga",
  "VALBalon", "VALBeruang", "VALBotol", "VALCake", "VALChoco",
  "VALCupid", "VALGift", "VALGiftbox", "VALHeart1", "VALHeart2",
  "VALHeart3", "VALHeart4", "VALKacamata", "VALKalender", "VALKelinci",
  "VALKucing", "VALMawar", "VALMawar2", "VALPenguin", "VALPermen",
  "VALPita", "VALSurat1", "VALSurat2", "VALToples",
  "VALBag", "VALBuket", "VALBurung", "VALCincin", "VALGembok", "VALHati", "VALKunci", "VALPanah",
  "IEDBulan", "IEDBulanbintang", "IEDKetupat", "IEDLentera", "IEDMajid1",
  "IEDMasjid2", "IEDMasjid3", "IEDMuslim", "IEDMuslimah", "IEDPohon", "IEDSurat", "IEDUnta",
  "LNYBgAwan1H", "LNYBgAwan2H", "LNYBgLampionH", "LNYBgSparkH",
  "LNYBgAwan1P", "LNYBgAwan2P", "LNYBgLampionP", "LNYBgSparkP",
  "LNYLampionPop", "LNYAngpaoPop", "LNYKantongPop", "LNYKipasPop", "LNYPerahuemasPop",
];

// Diarsipkan (tidak dirender lagi, lihat src/archive/ArchiveRoot.tsx):
// Hourglass, NewYearCap, NewYearDrink, NewYearGift, NewYearHat, NewYearMask, NewYearStar, StarGlasses, FirecrackerCalendar, Petasan, TripleBaloon, BaloonFace, Botol, GelasCheers, LampuDisko, PetasanGantung, Terompet, Jam, PartyBlow, Permen, PetasanLuncur, Pita, Tomat, Paprika, Radish, Terong, Wortel, Kol, Kentang, Timun, Ubiungu, Brokoli, Cabai, BawangBombai, BawangPutih.

mkdirSync("out", { recursive: true });
// Alpha: latar transparan dan tanpa bayangan lantai.
const alphaProps = { background: "transparent", shadow: false };
writeFileSync("out/alpha-props.json", JSON.stringify(alphaProps));
writeFileSync("out/white-props.json", JSON.stringify({ background: "#FFFFFF", shadow: false }));
writeFileSync("out/alpha-props-24.json", JSON.stringify({ ...alphaProps, fps: 24 }));

// Varian alpha: nama berkas, berkas props, dan opsi tambahan.
const ALPHA = {
  alpha: { suffix: "alpha", props: "out/alpha-props.json", extra: [] },
  alpha4k24: { suffix: "alpha_4k24", props: "out/alpha-props-24.json", extra: [] },
  alpha1080: { suffix: "alpha_1080", props: "out/alpha-props.json", extra: ["--scale=0.5"] },
};
if (mode !== "solid" && mode !== "white" && !ALPHA[mode]) {
  console.error(`Mode tidak dikenal: ${mode}`);
  process.exit(1);
}

// Saringan opsional: `npm run render:alpha -- Pop` hanya merender id yang mengandung "Pop".
const filter = process.argv[3];
for (const id of ids.filter((i) => !filter || i.includes(filter))) {
  const args =
    mode === "white"
      ? [
          "remotion", "render", id, `out/${id}_white.mp4`,
          "--codec=h264", "--crf=12", "--props=out/white-props.json",
        ]
      : mode !== "solid"
      ? [
          "remotion", "render", id, `out/${id}_${ALPHA[mode].suffix}.mov`,
          "--codec=prores", "--prores-profile=4444",
          "--pixel-format=yuva444p10le", "--image-format=png",
          `--props=${ALPHA[mode].props}`,
          ...ALPHA[mode].extra,
        ]
      : [
          "remotion", "render", id, `out/${id}.mp4`,
          "--codec=h264", "--crf=12",
        ];
  console.log(`\n▶ ${id} (${mode})`);
  const r = spawnSync("npx", args, {
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
