export const FPS = 30;
export const VOICE_END = 30.30;
export const END_REAL = 30.50;
export const OLD_TOTAL = Math.round(END_REAL * FPS);
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_REAL: Record<string, number> = {
  stare: 0.0,
  ask: 5.5,
  clock: 10.5,
  backdoor: 16.5,
  dawn: 21.5,
  phone: 25.5,
};
export const SHOT_START: Record<string, number> = {
  stare: 0, ask: 165, clock: 315, backdoor: 495, dawn: 645, phone: 765,
};
export const WORDS_REAL = WORDS;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
