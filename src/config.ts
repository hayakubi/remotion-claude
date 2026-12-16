import { DEFAULT_BACKGROUND } from "./utils";

// Ukuran dan frame rate bersama. Set non-LNY persegi 2160x2160, set LNY 4K landscape 3840x2160, 30 fps.
export const WIDTH = 2160;
export const HEIGHT = 2160;
export const FPS = 30;
// Set LNY memakai 4K landscape (UHD), set lainnya persegi.
export const LNY_WIDTH = 3840;

// Frame rate bisa diganti lewat props (--props='{"fps":24}'); durasi detik tetap, loop tetap mulus.
export const meta = (frames30: number) => ({ props }: { props: Record<string, unknown> }) => {
  const fps = typeof props.fps === "number" ? props.fps : FPS;
  return { fps, durationInFrames: Math.round((frames30 / FPS) * fps) };
};

export const defaultProps = { background: DEFAULT_BACKGROUND, shadow: true };

