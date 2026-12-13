import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook',    why: 'hook: night street + ominous car', keys: [K(R.hook,    ['youngman','oldman'], 'FS',  12, 7, 46, {push: 1.08, settle: [0.08,0.5]})]},
  {name: 'routine', why: 'amin closes shop',                  keys: [K(R.routine, 'youngman',             'MCU', -14, 4, 38, {push: 1.10})]},
  {name: 'engine',  why: 'black car approaches',              keys: [K(R.engine,  ['youngman'],           'FS',  18, 7, 48, {push: 1.06})]},
  {name: 'gone',    why: 'morning after neighbor gone',       keys: [K(R.gone,    ['youngman','oldman'],  'FS',  -12, 7, 46, {push: 1.07})]},
  {name: 'return',  why: 'car returns at 2am',                keys: [K(R.return,  'youngman',             'MCU', 16, 4, 38, {push: 1.12, shake: 0.25})]},
  {name: 'cliff',   why: 'window lowers cliffhanger',         keys: [K(R.cliff,   'youngman',             'CU',  -10, 2, 30, {push: 1.15, shake: 0.35})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
