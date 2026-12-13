import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'hook', keys: [K(R.hook, ['preacher', 'youngman'], 'FS', 12, 7, 44, {push: 1.08, settle: [0.08, 0.5]})]},
  {name: 'amin', why: 'amin', keys: [K(R.amin, 'youngman', 'MCU', -14, 4, 38, {push: 1.09})]},
  {name: 'visitor', why: 'visitor', keys: [K(R.visitor, ['preacher', 'youngman'], 'FS', 12, 7, 44, {push: 1.07})]},
  {name: 'days', why: 'days', keys: [K(R.days, 'youngman', 'MCU', 14, 4, 38, {push: 1.1})]},
  {name: 'shadow', why: 'shadow', keys: [K(R.shadow, ['preacher', 'youngman'], 'FS', -12, 7, 44, {push: 1.09})]},
  {name: 'cliff', why: 'cliff', keys: [K(R.cliff, ['preacher', 'youngman'], 'FS', 12, 6, 42, {push: 1.12})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
