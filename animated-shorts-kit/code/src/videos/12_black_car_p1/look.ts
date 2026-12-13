import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [31.0, 'golden'], [43.0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number], lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (f: number) => {
  const t = f/30;
  if (t < 31.0) return 0.85;      // night
  if (t < 43.0) return 0.15;      // morning after
  return 0.88;                    // night returns
};
