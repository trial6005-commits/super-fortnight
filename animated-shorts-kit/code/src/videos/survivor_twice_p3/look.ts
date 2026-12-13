import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const TOD: [number, Tod][] = [[0, 'indoor'], [SHOT_REAL.life, 'day'], [SHOT_REAL.death, 'golden']];
export const INTERIOR = {
  shots: ['doctors'] as string[], centre: [28.4, 6.2] as [number, number], pool: [28.4, 0, 6.0] as [number, number, number],
  lamp: [28.4, 2.6, 5.8] as [number, number, number], lampPt: [28.4, 2.4, 6.0] as [number, number, number],
  cool: [28.4, 2.6, 6.0] as [number, number, number], warm: [28.4, 2.4, 5.8] as [number, number, number],
};
export const MOOD = (_f: number) => 0;
