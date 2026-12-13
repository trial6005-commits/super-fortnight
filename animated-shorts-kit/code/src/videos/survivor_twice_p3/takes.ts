import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'doctors', why: 'hospital ward: bed, IV and clipboard around the seated survivor', keys: [
    K(SHOT_REAL.doctors, ['banker', 'nurse', 'shopper2'], 'FS', -6, 6, 44, {push: 1.05, settle: [0.08, 0.5]}),
    K(T('doctors', 'التقرير'), 'banker', 'MS', -16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06}),
  ]},
  {name: 'life', why: 'park years later: family and bench under the trees', keys: [
    K(SHOT_REAL.life, ['banker', 'woman'], 'FS', 12, 6, 44, {push: 1.06}),
    K(T('life', 'السلام'), 'banker', 'MCU', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.06}),
  ]},
  {name: 'peace', why: 'he lectures students under the banner: no hate, peace', keys: [
    K(SHOT_REAL.peace, ['banker', 'kid', 'youngwoman'], 'FS', -10, 7, 46, {push: 1.06}),
    K(T('peace', 'كنبغي'), 'banker', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.06}),
  ]},
  {name: 'death', why: 'cemetery: the old man at the stones, arc into his face', keys: [
    K(SHOT_REAL.death, ['magee', 'woman'], 'MS', 12, 5, 40, {push: 1.06}),
    K(T('death', 'مرات'), 'magee', 'CU', 16, 3, 38, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05}),
  ]},
  {name: 'finale', why: 'final callback: pushed in tight on the old man and the cracked wall', keys: [
    K(SHOT_REAL.finale, 'magee', 'MCU', 14, 4, 40, {push: 1.06}),
    K(T('finale', 'يجلس'), 'magee', 'CU', 18, 3, 38, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.05}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
