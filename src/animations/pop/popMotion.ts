import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Gerakan non-loop (pop in, diam, pop out). Semua waktu memakai satuan frame @30 fps,
 * jadi tetap benar saat fps diganti lewat props.
 */
export const POP_FRAMES = 180; // 6 detik
export const OUT = 146; // awal pop out

export const useT = (): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (frame * 30) / fps;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Progres 0..1 dari `start` selama `dur` frame dengan easing tertentu. */
export const seg = (t: number, start: number, dur: number, easing: (x: number) => number): number =>
  interpolate(t, [start, start + dur], [0, 1], { ...clamp, easing });

type PopOptions = {
  /** Frame mulai masuk. */
  at: number;
  /** Frame mulai keluar. */
  out: number;
  inDur?: number;
  outDur?: number;
  /** Besar overshoot saat masuk (1 ≈ 4%, 1.5 ≈ 8%). */
  over?: number;
};

/**
 * Skala 0 → 1 → 0. Masuk: ease-out dengan overshoot kecil. Keluar: ease-in dengan
 * anticipation (membesar sedikit dulu, lalu menyusut).
 */
export const pop = (t: number, { at, out, inDur = 16, outDur = 14, over = 1.2 }: PopOptions): number => {
  const a = seg(t, at, inDur, Easing.out(Easing.back(over)));
  const b = seg(t, out, outDur, Easing.in(Easing.back(1.4)));
  return Math.max(0, a * (1 - b));
};

/** Follow-through: ayunan yang teredam setelah `start`, nol sebelumnya. */
export const settle = (t: number, start: number, amp: number, period = 24, decay = 20): number => {
  const d = t - start;
  return d <= 0 ? 0 : amp * Math.sin((2 * Math.PI * d) / period) * Math.exp(-d / decay);
};

/** Squash singkat (0..1..0) di sekitar momen mendarat. */
export const squash = (t: number, at: number, dur = 10): number =>
  t <= at || t >= at + dur ? 0 : Math.sin((Math.PI * (t - at)) / dur);
