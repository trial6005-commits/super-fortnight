// part 2: the dark path, the dog, then dawn at the pharmacy, morning in the village, daylight 20 years later
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [11.88, 'golden'], [23.1, 'day'], [42.88, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night 0.93 -> dawn 0.3 -> day 0.05 */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 11.88) return 0.93;   // still night on the path
  if (t < 15.72) return 0.62;   // first light behind the ridge
  if (t < 23.1) return 0.66;    // the pharmacy in the half-dark
  if (t < 33.94) return 0.58;
  if (t < 38.8) return 0.55;    // the drive home
  if (t < 42.88) return 0.34;   // dawn in the village
  return 0.06;                  // 20 years later, full morning
};
