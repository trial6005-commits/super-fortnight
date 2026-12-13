export const FPS = 30;
export const VOICE_END = 38.32;
export const END_REAL = 38.55;
export const OLD_TOTAL = Math.round(END_REAL * FPS);
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_REAL: Record<string, number> = {
  enter: 0.0,
  fog: 6.5,
  car1: 11.8,
  car2: 17.5,
  car3: 22.5,
  lights: 28.5,
  cliff: 34.5,
};
export const SHOT_START: Record<string, number> = {
  enter: 0,
  fog: 195,
  car1: 354,
  car2: 525,
  car3: 675,
  lights: 855,
  cliff: 1035,
};
export const WORDS_REAL = WORDS;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
