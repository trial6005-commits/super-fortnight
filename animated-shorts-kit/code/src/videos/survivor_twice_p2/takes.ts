import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'return', why: 'he walks the Nagasaki quay in silence', keys: [
    K(SHOT_REAL.return, 'banker', 'WS', -14, 8, 46, {push: 1.05, settle: [0.08, 0.5]}),
    K(T('return', 'أمان'), 'banker', 'MS', -16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06}),
  ]},
  {name: 'boss', why: 'the boss points and refuses to believe; arc onto the wall answer', keys: [
    K(SHOT_REAL.boss, ['banker', 'magee'], 'FS', 12, 6, 44, {push: 1.06}),
    K(T('boss', 'الحيط'), 'banker', 'MCU', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.06}),
  ]},
  {name: 'boom2', why: 'mid-sentence the sky dies: flash, whip, harder kick', keys: [
    K(SHOT_REAL.boom2, ['banker', 'magee'], 'FS', -12, 6, 44, {push: 1.05}),
    K(T('boom2', 'انفجرت'), 'banker', 'MS', -18, 4, 40, {move: 'arc', lead: 0.2, dur: 0.6, push: 1.04}),
  ]},
  {name: 'again', why: 'under the tipped desk again, arc in on the repeated miracle', keys: [
    K(SHOT_REAL.again, ['banker', 'magee'], 'MS', 10, 5, 40, {push: 1.08}),
    K(T('again', 'ثانية'), 'banker', 'CU', 14, 3, 38, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
  ]},
  {name: 'cliff', why: 'cliffhanger: the whole world understood nothing', keys: [
    K(SHOT_REAL.cliff, 'banker', 'MCU', 14, 4, 40, {push: 1.08}),
    K(T('cliff', 'حاجة'), 'banker', 'CU', 18, 3, 38, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.05}),
  ]},
];

export const KICKS: Kick[] = [{t: T('boom2', 'انفجرت'), a: 3.4, z: 0.16}];
export const WHIPS: Whip[] = [{t: T('boom2', 'انفجرت'), s: 0.35}];
export const FLASHES: Flash[] = [{t: T('boom2', 'انفجرت'), a: 1.2}];
