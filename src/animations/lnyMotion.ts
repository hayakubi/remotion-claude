import { TAU } from "../utils";

/** Gelombang sinus periodik: `cycles` harus bilangan bulat agar loop mulus. */
export const wave = (u: number, cycles = 1, phase = 0): number => Math.sin(TAU * cycles * u + phase);

/** Pantulan: 0 di titik sentuh, 1 di puncak, `times` kali per loop. */
export const bounce = (u: number, times: number, phase = 0): number =>
  Math.abs(Math.sin(Math.PI * times * u + phase));

/** Smootherstep 0..1. */
export const smooth = (t: number): number => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * x * (x * (x * 6 - 15) + 10);
};
