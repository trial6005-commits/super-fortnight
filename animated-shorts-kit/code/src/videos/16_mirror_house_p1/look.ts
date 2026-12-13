// 16_mirror_house — grandmother's entrance hall, 3 a.m.: one weak lamp, moonlight through the courtyard arch.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'workshop']];
const ALL = ['hook', 'return', 'dust', 'scoff', 'unveil', 'lag', 'smile', 'turn', 'voice'];
export const INTERIOR = {shots: ALL, centre: [0, 0] as [number, number], pool: [0.2, 0, 7.2] as [number, number, number],
  lamp: [2.9, 2.4, 9.0] as [number, number, number], lampPt: [2.9, 2.35, 9.0] as [number, number, number],
  cool: [-2.6, 2.5, 13.2] as [number, number, number], warm: [0.2, 2.6, 7.5] as [number, number, number]};
/** night mood 0..1: dark at the hook, rising as the reflection betrays her */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 5.6) return 0.54;
  if (t < 10.6) return 0.47;
  if (t < 17.4) return 0.4;
  if (t < 21.8) return 0.45;
  if (t < 27.4) return 0.58;
  if (t < 31.6) return 0.68;
  if (t < 35.4) return 0.76;
  if (t < 39.6) return 0.86;
  return 0.97;
};
