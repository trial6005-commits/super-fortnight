export const FPS = 30;
export const VOICE_END = 37.49;
export const END_REAL = 37.70;
export const OLD_TOTAL = Math.round(END_REAL * FPS);
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_REAL: Record<string, number> = {
  run: 0.0,
  storefront: 5.2,
  inside: 9.2,
  plea: 14.5,
  robot: 19.0,
  repeat: 24.0,
  window: 29.0,
  doppel: 32.5,
};
export const SHOT_START: Record<string, number> = {
  run: 0, storefront: 156, inside: 276, plea: 435, robot: 570, repeat: 720, window: 870, doppel: 975,
};
export const WORDS_REAL = WORDS;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
