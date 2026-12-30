import { LNYBgAwan1H, LNYBgAwan1P } from "./animations/LNYBgAwan1";
import { LNYBgAwan2H, LNYBgAwan2P } from "./animations/LNYBgAwan2";
import { LNYBgLampionH, LNYBgLampionP } from "./animations/LNYBgLampion";
import { LNYBgSparkH, LNYBgSparkP } from "./animations/LNYBgSpark";
import React from "react";
import { Composition } from "remotion";
import { LNYAngpao } from "./animations/LNYAngpao";
import { LNYAwan } from "./animations/LNYAwan";
import { LNYBarongsai } from "./animations/LNYBarongsai";
import { LNYBunga } from "./animations/LNYBunga";
import { LNYCoin } from "./animations/LNYCoin";
import { LNYGapura } from "./animations/LNYGapura";
import { LNYIkan } from "./animations/LNYIkan";
import { LNYJeruk } from "./animations/LNYJeruk";
import { LNYKambing1 } from "./animations/LNYKambing1";
import { LNYKambing2 } from "./animations/LNYKambing2";
import { LNYKambing3 } from "./animations/LNYKambing3";
import { LNYKambing4 } from "./animations/LNYKambing4";
import { LNYKantong } from "./animations/LNYKantong";
import { LNYKembangapi } from "./animations/LNYKembangapi";
import { LNYKendang } from "./animations/LNYKendang";
import { LNYKipas } from "./animations/LNYKipas";
import { LNYLampion } from "./animations/LNYLampion";
import { LNYPerahuemas } from "./animations/LNYPerahuemas";
import { LNYPetasan } from "./animations/LNYPetasan";
import { LNYVasbunga } from "./animations/LNYVasbunga";
import { VALBalon } from "./animations/VALBalon";
import { VALBeruang } from "./animations/VALBeruang";
import { VALBotol } from "./animations/VALBotol";
import { VALCake } from "./animations/VALCake";
import { VALChoco } from "./animations/VALChoco";
import { VALCupid } from "./animations/VALCupid";
import { VALGift } from "./animations/VALGift";
import { VALGiftbox } from "./animations/VALGiftbox";
import { VALHeart1 } from "./animations/VALHeart1";
import { VALHeart2 } from "./animations/VALHeart2";
import { VALHeart3 } from "./animations/VALHeart3";
import { VALHeart4 } from "./animations/VALHeart4";
import { VALKacamata } from "./animations/VALKacamata";
import { VALKalender } from "./animations/VALKalender";
import { VALKelinci } from "./animations/VALKelinci";
import { VALKucing } from "./animations/VALKucing";
import { VALMawar } from "./animations/VALMawar";
import { VALMawar2 } from "./animations/VALMawar2";
import { VALPenguin } from "./animations/VALPenguin";
import { VALPermen } from "./animations/VALPermen";
import { VALPita } from "./animations/VALPita";
import { VALSurat1 } from "./animations/VALSurat1";
import { VALSurat2 } from "./animations/VALSurat2";
import { VALToples } from "./animations/VALToples";
import { VALBag } from "./animations/VALBag";
import { VALBuket } from "./animations/VALBuket";
import { VALBurung } from "./animations/VALBurung";
import { VALCincin } from "./animations/VALCincin";
import { VALGembok } from "./animations/VALGembok";
import { VALHati } from "./animations/VALHati";
import { VALKunci } from "./animations/VALKunci";
import { VALPanah } from "./animations/VALPanah";
import { LNYLampionPop } from "./animations/pop/LNYLampionPop";
import { LNYAngpaoPop } from "./animations/pop/LNYAngpaoPop";
import { LNYKantongPop } from "./animations/pop/LNYKantongPop";
import { LNYKipasPop } from "./animations/pop/LNYKipasPop";
import { LNYPerahuemasPop } from "./animations/pop/LNYPerahuemasPop";
import { POP_FRAMES } from "./animations/pop/popMotion";
import { IEDBulan } from "./animations/IEDBulan";
import { IEDBulanbintang } from "./animations/IEDBulanbintang";
import { IEDKetupat } from "./animations/IEDKetupat";
import { IEDLentera } from "./animations/IEDLentera";
import { IEDMajid1 } from "./animations/IEDMajid1";
import { IEDMasjid2 } from "./animations/IEDMasjid2";
import { IEDMasjid3 } from "./animations/IEDMasjid3";
import { IEDMuslim } from "./animations/IEDMuslim";
import { IEDMuslimah } from "./animations/IEDMuslimah";
import { IEDPohon } from "./animations/IEDPohon";
import { IEDSurat } from "./animations/IEDSurat";
import { IEDUnta } from "./animations/IEDUnta";
import { BACKGROUNDS } from "./backgrounds";
import { FPS, HEIGHT, LNY_WIDTH, defaultProps, meta } from "./config";

// Komposisi non-LNY diarsipkan di src/archive/ArchiveRoot.tsx (lihat README untuk mengaktifkan kembali).
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LNYAngpao"
        component={LNYAngpao}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-angpao"] }}
      />
      <Composition
        id="LNYAwan"
        component={LNYAwan}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-awan"] }}
      />
      <Composition
        id="LNYBarongsai"
        component={LNYBarongsai}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-barongsai"] }}
      />
      <Composition
        id="LNYBunga"
        component={LNYBunga}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-bunga"] }}
      />
      <Composition
        id="LNYCoin"
        component={LNYCoin}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-coin"] }}
      />
      <Composition
        id="LNYGapura"
        component={LNYGapura}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-gapura"] }}
      />
      <Composition
        id="LNYIkan"
        component={LNYIkan}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-ikan"] }}
      />
      <Composition
        id="LNYJeruk"
        component={LNYJeruk}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-jeruk"] }}
      />
      <Composition
        id="LNYKambing1"
        component={LNYKambing1}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-kambing1"] }}
      />
      <Composition
        id="LNYKambing2"
        component={LNYKambing2}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-kambing2"] }}
      />
      <Composition
        id="LNYKambing3"
        component={LNYKambing3}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-kambing3"] }}
      />
      <Composition
        id="LNYKambing4"
        component={LNYKambing4}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-kambing4"] }}
      />
      <Composition
        id="LNYKantong"
        component={LNYKantong}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-kantong"] }}
      />
      <Composition
        id="LNYKembangapi"
        component={LNYKembangapi}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-kembangapi"] }}
      />
      <Composition
        id="LNYKendang"
        component={LNYKendang}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-kendang"] }}
      />
      <Composition
        id="LNYKipas"
        component={LNYKipas}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-kipas"] }}
      />
      <Composition
        id="LNYLampion"
        component={LNYLampion}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-lampion"] }}
      />
      <Composition
        id="LNYPerahuemas"
        component={LNYPerahuemas}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-perahuemas"] }}
      />
      <Composition
        id="LNYPetasan"
        component={LNYPetasan}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-petasan"] }}
      />
      <Composition
        id="LNYVasbunga"
        component={LNYVasbunga}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-vasbunga"] }}
      />
      <Composition
        id="VALBalon"
        component={VALBalon}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-balon"] }}
      />
      <Composition
        id="VALBeruang"
        component={VALBeruang}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-beruang"] }}
      />
      <Composition
        id="VALBotol"
        component={VALBotol}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-botol"] }}
      />
      <Composition
        id="VALCake"
        component={VALCake}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-cake"] }}
      />
      <Composition
        id="VALChoco"
        component={VALChoco}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-choco"] }}
      />
      <Composition
        id="VALCupid"
        component={VALCupid}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-cupid"] }}
      />
      <Composition
        id="VALGift"
        component={VALGift}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-gift"] }}
      />
      <Composition
        id="VALGiftbox"
        component={VALGiftbox}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-giftbox"] }}
      />
      <Composition
        id="VALHeart1"
        component={VALHeart1}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-heart1"] }}
      />
      <Composition
        id="VALHeart2"
        component={VALHeart2}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-heart2"] }}
      />
      <Composition
        id="VALHeart3"
        component={VALHeart3}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-heart3"] }}
      />
      <Composition
        id="VALHeart4"
        component={VALHeart4}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-heart4"] }}
      />
      <Composition
        id="VALKacamata"
        component={VALKacamata}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-kacamata"] }}
      />
      <Composition
        id="VALKalender"
        component={VALKalender}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-kalender"] }}
      />
      <Composition
        id="VALKelinci"
        component={VALKelinci}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-kelinci"] }}
      />
      <Composition
        id="VALKucing"
        component={VALKucing}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-kucing"] }}
      />
      <Composition
        id="VALMawar"
        component={VALMawar}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-mawar"] }}
      />
      <Composition
        id="VALMawar2"
        component={VALMawar2}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-mawar2"] }}
      />
      <Composition
        id="VALPenguin"
        component={VALPenguin}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-penguin"] }}
      />
      <Composition
        id="VALPermen"
        component={VALPermen}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-permen"] }}
      />
      <Composition
        id="VALPita"
        component={VALPita}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-pita"] }}
      />
      <Composition
        id="VALSurat1"
        component={VALSurat1}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-surat1"] }}
      />
      <Composition
        id="VALSurat2"
        component={VALSurat2}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-surat2"] }}
      />
      <Composition
        id="VALToples"
        component={VALToples}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["02-val-toples"] }}
      />
      <Composition
        id="VALBag"
        component={VALBag}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["05-val-bag"] }}
      />
      <Composition
        id="VALBuket"
        component={VALBuket}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["05-val-buket"] }}
      />
      <Composition
        id="VALBurung"
        component={VALBurung}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["05-val-burung"] }}
      />
      <Composition
        id="VALCincin"
        component={VALCincin}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["05-val-cincin"] }}
      />
      <Composition
        id="VALGembok"
        component={VALGembok}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["05-val-gembok"] }}
      />
      <Composition
        id="VALHati"
        component={VALHati}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["05-val-hati"] }}
      />
      <Composition
        id="VALKunci"
        component={VALKunci}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["05-val-kunci"] }}
      />
      <Composition
        id="VALPanah"
        component={VALPanah}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["05-val-panah"] }}
      />
      <Composition
        id="LNYLampionPop"
        component={LNYLampionPop}
        durationInFrames={POP_FRAMES} // 6 detik, non-loop (pop in/out)
        calculateMetadata={meta(POP_FRAMES)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-lampion"] }}
      />
      <Composition
        id="LNYAngpaoPop"
        component={LNYAngpaoPop}
        durationInFrames={POP_FRAMES} // 6 detik, non-loop (pop in/out)
        calculateMetadata={meta(POP_FRAMES)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-angpao"] }}
      />
      <Composition
        id="LNYKantongPop"
        component={LNYKantongPop}
        durationInFrames={POP_FRAMES} // 6 detik, non-loop (pop in/out)
        calculateMetadata={meta(POP_FRAMES)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-kantong"] }}
      />
      <Composition
        id="LNYKipasPop"
        component={LNYKipasPop}
        durationInFrames={POP_FRAMES} // 6 detik, non-loop (pop in/out)
        calculateMetadata={meta(POP_FRAMES)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-kipas"] }}
      />
      <Composition
        id="LNYPerahuemasPop"
        component={LNYPerahuemasPop}
        durationInFrames={POP_FRAMES} // 6 detik, non-loop (pop in/out)
        calculateMetadata={meta(POP_FRAMES)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["01-LNY-perahuemas"] }}
      />
      <Composition
        id="IEDBulan"
        component={IEDBulan}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["04-ied-bulan"] }}
      />
      <Composition
        id="IEDBulanbintang"
        component={IEDBulanbintang}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["04-ied-bulanbintang"] }}
      />
      <Composition
        id="IEDKetupat"
        component={IEDKetupat}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["04-ied-ketupat"] }}
      />
      <Composition
        id="IEDLentera"
        component={IEDLentera}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["04-ied-lentera"] }}
      />
      <Composition
        id="IEDMajid1"
        component={IEDMajid1}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["04-ied-majid1"] }}
      />
      <Composition
        id="IEDMasjid2"
        component={IEDMasjid2}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["04-ied-masjid2"] }}
      />
      <Composition
        id="IEDMasjid3"
        component={IEDMasjid3}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["04-ied-masjid3"] }}
      />
      <Composition
        id="IEDMuslim"
        component={IEDMuslim}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["04-ied-muslim"] }}
      />
      <Composition
        id="IEDMuslimah"
        component={IEDMuslimah}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["04-ied-muslimah"] }}
      />
      <Composition
        id="IEDPohon"
        component={IEDPohon}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["04-ied-pohon"] }}
      />
      <Composition
        id="IEDSurat"
        component={IEDSurat}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["04-ied-surat"] }}
      />
      <Composition
        id="IEDUnta"
        component={IEDUnta}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["04-ied-unta"] }}
      />
      <Composition
        id="LNYBgAwan1H"
        component={LNYBgAwan1H}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["03-lnybg-awan1_h"] }}
      />
      <Composition
        id="LNYBgAwan2H"
        component={LNYBgAwan2H}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["03-lnybg-awan2_h"] }}
      />
      <Composition
        id="LNYBgLampionH"
        component={LNYBgLampionH}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["03-lnybg-lampion_h"] }}
      />
      <Composition
        id="LNYBgSparkH"
        component={LNYBgSparkH}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={LNY_WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["03-lnybg-spark_h"] }}
      />
      <Composition
        id="LNYBgAwan1P"
        component={LNYBgAwan1P}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={HEIGHT} // portrait 2160x3840
        height={LNY_WIDTH}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["03-lnybg-awan1_p"] }}
      />
      <Composition
        id="LNYBgAwan2P"
        component={LNYBgAwan2P}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={HEIGHT} // portrait 2160x3840
        height={LNY_WIDTH}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["03-lnybg-awan2_p"] }}
      />
      <Composition
        id="LNYBgLampionP"
        component={LNYBgLampionP}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={HEIGHT} // portrait 2160x3840
        height={LNY_WIDTH}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["03-lnybg-lampion_p"] }}
      />
      <Composition
        id="LNYBgSparkP"
        component={LNYBgSparkP}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={HEIGHT} // portrait 2160x3840
        height={LNY_WIDTH}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["03-lnybg-spark_p"] }}
      />
    </>
  );
};
