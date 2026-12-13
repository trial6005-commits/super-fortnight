import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'resolve', why: 'amin returns to confront',     keys: [K(R.resolve, 'youngman', 'FS',  12, 7, 46, {push: 1.07})]},
  {name: 'empty',   why: 'car empty, no driver',          keys: [K(R.empty,   'youngman', 'MCU', -16, 4, 38, {push: 1.10, shake: 0.2})]},
  {name: 'mirror',  why: 'face in mirror reveal',         keys: [K(R.mirror,  'youngman', 'CU',   14, 2, 28, {push: 1.16, shake: 0.35})]},
  {name: 'morning', why: 'morning after, glove remains',  keys: [K(R.morning, 'youngman', 'FS',  -10, 7, 46, {push: 1.05})]},
  {name: 'loop',    why: 'engine starts again - loop',    keys: [K(R.loop,    'youngman', 'CU',  -12, 2, 30, {push: 1.18, shake: 0.45})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
