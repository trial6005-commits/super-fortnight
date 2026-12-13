import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [21.5, 'golden']];
export const INTERIOR = {
  shots: ['stare', 'ask', 'clock', 'backdoor'],
  centre: [-1.0, 0.0] as [number, number],
  pool: [-1.5, 0, 1.5] as [number, number, number],
  lamp: [-1.0, 2.7, 1.6] as [number, number, number],
  lampPt: [-1.0, 2.5, 1.6] as [number, number, number],
  cool: [0.0, 2.2, 3.2] as [number, number, number],
  warm: [-2.0, 2.6, 1.4] as [number, number, number],
};
// Eerie night inside store -> breaks into bright golden dawn at 21.5s!
export const MOOD = (f: number) => (f < 645 ? 0.5 : 0);
