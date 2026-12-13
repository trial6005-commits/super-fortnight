import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {
  shots: ['inside', 'plea', 'robot', 'repeat', 'window'],
  centre: [-1.0, 1.5] as [number, number],
  pool: [-1.5, 0, 1.5] as [number, number, number],
  lamp: [-1.0, 2.7, 1.6] as [number, number, number],
  lampPt: [-1.0, 2.5, 1.6] as [number, number, number],
  cool: [0.0, 2.2, 3.2] as [number, number, number],
  warm: [-2.0, 2.6, 1.4] as [number, number, number],
};
// Dark street outside (0.85), eerie dim interior inside (0.45), dark again for doppelganger outside!
export const MOOD = (f: number) => (f >= 276 && f < 975 ? 0.45 : 0.88);
