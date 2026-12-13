import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [SHOT_REAL.origin, 'indoor'], [SHOT_REAL.aftermath, 'golden']];
export const INTERIOR = {
  shots: ['origin', 'office', 'boom'] as string[], centre: [28.3, 6.3] as [number, number], pool: [28.3, 0, 6.1] as [number, number, number],
  lamp: [28.3, 2.45, 5.7] as [number, number, number], lampPt: [28.3, 2.35, 5.9] as [number, number, number],
  cool: [28.3, 2.2, 6.0] as [number, number, number], warm: [28.3, 2.7, 5.8] as [number, number, number],
};
export const MOOD = (_f: number) => 0;
