import React from "react";
import { Composition } from "remotion";
import { BaloonFace } from "./animations/BaloonFace";
import { FirecrackerCalendar } from "./animations/FirecrackerCalendar";
import { Petasan } from "./animations/Petasan";
import { TripleBaloon } from "./animations/TripleBaloon";
import { Botol } from "./animations/Botol";
import { GelasCheers } from "./animations/GelasCheers";
import { LampuDisko } from "./animations/LampuDisko";
import { PetasanGantung } from "./animations/PetasanGantung";
import { Terompet } from "./animations/Terompet";
import { Jam } from "./animations/Jam";
import { PartyBlow } from "./animations/PartyBlow";
import { Permen } from "./animations/Permen";
import { PetasanLuncur } from "./animations/PetasanLuncur";
import { Pita } from "./animations/Pita";
import { Tomat } from "./animations/Tomat";
import { Paprika } from "./animations/Paprika";
import { Radish } from "./animations/Radish";
import { Terong } from "./animations/Terong";
import { Wortel } from "./animations/Wortel";
import { Kol } from "./animations/Kol";
import { Kentang } from "./animations/Kentang";
import { Timun } from "./animations/Timun";
import { Ubiungu } from "./animations/Ubiungu";
import { Brokoli } from "./animations/Brokoli";
import { Cabai } from "./animations/Cabai";
import { BawangBombai } from "./animations/BawangBombai";
import { BawangPutih } from "./animations/BawangPutih";
import { LNYAngpao } from "./animations/LNYAngpao";
import { LNYAwan } from "./animations/LNYAwan";
import { LNYBarongsai } from "./animations/LNYBarongsai";
import { LNYBunga } from "./animations/LNYBunga";
import { LNYCoin } from "./animations/LNYCoin";
import { Hourglass } from "./animations/Hourglass";
import { NewYearCap } from "./animations/NewYearCap";
import { NewYearDrink } from "./animations/NewYearDrink";
import { NewYearGift } from "./animations/NewYearGift";
import { NewYearHat } from "./animations/NewYearHat";
import { NewYearMask } from "./animations/NewYearMask";
import { NewYearStar } from "./animations/NewYearStar";
import { StarGlasses } from "./animations/StarGlasses";
import { DEFAULT_BACKGROUND } from "./utils";
import { BACKGROUNDS } from "./backgrounds";

// 4K UHD landscape, 30 fps (diterima Shutterstock, Adobe Stock, Envato, Storyblocks).
const WIDTH = 2160;
const HEIGHT = 2160;
const FPS = 30;
// Set LNY memakai 4K landscape (UHD), set lainnya persegi.
const LNY_WIDTH = 3840;

// Frame rate bisa diganti lewat props (--props='{"fps":24}'); durasi detik tetap, loop tetap mulus.
const meta = (frames30: number) => ({ props }: { props: Record<string, unknown> }) => {
  const fps = typeof props.fps === "number" ? props.fps : FPS;
  return { fps, durationInFrames: Math.round((frames30 / FPS) * fps) };
};

const defaultProps = { background: DEFAULT_BACKGROUND, shadow: true };

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Hourglass"
        component={Hourglass}
        durationInFrames={300} // 10 detik
        calculateMetadata={meta(300)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Hourglass"] }}
      />
      <Composition
        id="NewYearCap"
        component={NewYearCap}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["NewYearCap"] }}
      />
      <Composition
        id="NewYearDrink"
        component={NewYearDrink}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["NewYearDrink"] }}
      />
      <Composition
        id="NewYearGift"
        component={NewYearGift}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["NewYearGift"] }}
      />
      <Composition
        id="NewYearHat"
        component={NewYearHat}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["NewYearHat"] }}
      />
      <Composition
        id="NewYearMask"
        component={NewYearMask}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["NewYearMask"] }}
      />
      <Composition
        id="NewYearStar"
        component={NewYearStar}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["NewYearStar"] }}
      />
      <Composition
        id="StarGlasses"
        component={StarGlasses}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["StarGlasses"] }}
      />
      <Composition
        id="BaloonFace"
        component={BaloonFace}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["BaloonFace"] }}
      />
      <Composition
        id="FirecrackerCalendar"
        component={FirecrackerCalendar}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["FirecrackerCalendar"] }}
      />
      <Composition
        id="Petasan"
        component={Petasan}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Petasan"] }}
      />
      <Composition
        id="TripleBaloon"
        component={TripleBaloon}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["TripleBaloon"] }}
      />
      <Composition
        id="Botol"
        component={Botol}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Botol"] }}
      />
      <Composition
        id="GelasCheers"
        component={GelasCheers}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["GelasCheers"] }}
      />
      <Composition
        id="LampuDisko"
        component={LampuDisko}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["LampuDisko"] }}
      />
      <Composition
        id="PetasanGantung"
        component={PetasanGantung}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["PetasanGantung"] }}
      />
      <Composition
        id="Terompet"
        component={Terompet}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Terompet"] }}
      />
      <Composition
        id="Jam"
        component={Jam}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Jam"] }}
      />
      <Composition
        id="PartyBlow"
        component={PartyBlow}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["PartyBlow"] }}
      />
      <Composition
        id="Permen"
        component={Permen}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Permen"] }}
      />
      <Composition
        id="PetasanLuncur"
        component={PetasanLuncur}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["PetasanLuncur"] }}
      />
      <Composition
        id="Pita"
        component={Pita}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Pita"] }}
      />
      <Composition
        id="Tomat"
        component={Tomat}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Tomat"] }}
      />
      <Composition
        id="Paprika"
        component={Paprika}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Paprika"] }}
      />
      <Composition
        id="Radish"
        component={Radish}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Radish"] }}
      />
      <Composition
        id="Terong"
        component={Terong}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Terong"] }}
      />
      <Composition
        id="Wortel"
        component={Wortel}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Wortel"] }}
      />
      <Composition
        id="Kol"
        component={Kol}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Kol"] }}
      />
      <Composition
        id="Kentang"
        component={Kentang}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Kentang"] }}
      />
      <Composition
        id="Timun"
        component={Timun}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Timun"] }}
      />
      <Composition
        id="Ubiungu"
        component={Ubiungu}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Ubiungu"] }}
      />
      <Composition
        id="Brokoli"
        component={Brokoli}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Brokoli"] }}
      />
      <Composition
        id="Cabai"
        component={Cabai}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["Cabai"] }}
      />
      <Composition
        id="BawangBombai"
        component={BawangBombai}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["BawangBombai"] }}
      />
      <Composition
        id="BawangPutih"
        component={BawangPutih}
        durationInFrames={240} // 8 detik, loop
        calculateMetadata={meta(240)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ ...defaultProps, background: BACKGROUNDS["BawangPutih"] }}
      />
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
    </>
  );
};
