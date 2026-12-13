import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'freeze',  why: 'amin frozen, hears name',      keys: [K(R.freeze,  'youngman', 'MCU', -16, 4, 36, {push: 1.12, shake: 0.25})]},
  {name: 'inside',  why: 'looks inside empty car',       keys: [K(R.inside,  'youngman', 'CU',   18, 2, 30, {push: 1.10, shake: 0.20})]},
  {name: 'runhome', why: 'runs home, sees light',        keys: [K(R.runhome, 'youngman', 'FS',  -14, 7, 46, {push: 1.06, shake: 0.15})]},
  {name: 'hiding',  why: 'hides at home shaking',        keys: [K(R.hiding,  'youngman', 'MCU',  12, 4, 38, {push: 1.08})]},
  {name: 'knock',   why: '3am knock cliffhanger',        keys: [K(R.knock,   'youngman', 'CU',  -10, 2, 28, {push: 1.18, shake: 0.4})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
