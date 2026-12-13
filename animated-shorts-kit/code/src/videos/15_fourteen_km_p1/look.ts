// night in the Atlas: village exterior, the lamp-lit room, then the path where the lamp dies
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1: village 0.86 -> room 0.72 (practical fire + lamp) -> path 0.94 */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 11.06) return 0.86;   // village, snow, moonlight
  if (t < 27.88) return 0.74;   // inside: stove + oil lamp
  if (t < 32.28) return 0.88;   // out of the door
  if (t < 43.24) return 0.93;   // the path, wind
  return 0.97;                  // the last beats: almost no light left
};
