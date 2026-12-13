import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'hook', keys: [K(R.hook, ['youngman', 'preacher'], 'FS', 12, 7, 44, {push: 1.08, settle: [0.08, 0.5]})]},
  {name: 'chase', why: 'chase', keys: [K(R.chase, 'youngman', 'MCU', -14, 4, 38, {push: 1.09})]},
  {name: 'fog', why: 'fog', keys: [K(R.fog, ['youngman', 'preacher'], 'FS', 12, 7, 44, {push: 1.07})]},
  {name: 'wall', why: 'wall', keys: [K(R.wall, ['preacher', 'youngman'], 'FS', -12, 7, 44, {push: 1.09})]},
  {name: 'fear', why: 'fear', keys: [K(R.fear, 'youngman', 'MCU', 14, 4, 38, {push: 1.1})]},
  {name: 'cliff', why: 'cliff', keys: [K(R.cliff, ['preacher', 'youngman'], 'FS', 12, 6, 42, {push: 1.12})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
