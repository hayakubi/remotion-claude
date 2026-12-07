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
import { Hourglass } from "./animations/Hourglass";
import { NewYearCap } from "./animations/NewYearCap";
import { NewYearDrink } from "./animations/NewYearDrink";
import { NewYearGift } from "./animations/NewYearGift";
import { NewYearHat } from "./animations/NewYearHat";
import { NewYearMask } from "./animations/NewYearMask";
import { NewYearStar } from "./animations/NewYearStar";
import { StarGlasses } from "./animations/StarGlasses";
import { DEFAULT_BACKGROUND } from "./utils";

// 4K UHD landscape, 30 fps (diterima Shutterstock, Adobe Stock, Envato, Storyblocks).
const WIDTH = 3840;
const HEIGHT = 2160;
const FPS = 30;

const defaultProps = { background: DEFAULT_BACKGROUND, shadow: true };

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Hourglass"
        component={Hourglass}
        durationInFrames={300} // 10 detik
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="NewYearCap"
        component={NewYearCap}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="NewYearDrink"
        component={NewYearDrink}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="NewYearGift"
        component={NewYearGift}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="NewYearHat"
        component={NewYearHat}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="NewYearMask"
        component={NewYearMask}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="NewYearStar"
        component={NewYearStar}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="StarGlasses"
        component={StarGlasses}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="BaloonFace"
        component={BaloonFace}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="FirecrackerCalendar"
        component={FirecrackerCalendar}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Petasan"
        component={Petasan}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="TripleBaloon"
        component={TripleBaloon}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Botol"
        component={Botol}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="GelasCheers"
        component={GelasCheers}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="LampuDisko"
        component={LampuDisko}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="PetasanGantung"
        component={PetasanGantung}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Terompet"
        component={Terompet}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Jam"
        component={Jam}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="PartyBlow"
        component={PartyBlow}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Permen"
        component={Permen}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="PetasanLuncur"
        component={PetasanLuncur}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Pita"
        component={Pita}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Tomat"
        component={Tomat}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Paprika"
        component={Paprika}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Radish"
        component={Radish}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Terong"
        component={Terong}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Wortel"
        component={Wortel}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Kol"
        component={Kol}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Kentang"
        component={Kentang}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Timun"
        component={Timun}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Ubiungu"
        component={Ubiungu}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Brokoli"
        component={Brokoli}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="Cabai"
        component={Cabai}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="BawangBombai"
        component={BawangBombai}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Composition
        id="BawangPutih"
        component={BawangPutih}
        durationInFrames={240} // 8 detik, loop
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
    </>
  );
};
