import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'hook', why: 'ecu face then dolly reveal to the ruined city and cloud', keys: [
    K(SHOT_REAL.hook, 'banker', 'CU', 0, 2, 40, {ecu: true, push: 1.02}),
    K(T('hook', 'الثانية'), 'banker', 'WS', 16, 9, 46, {move: 'dolly', lead: 0, dur: 1.6, push: 1.05}),
  ]},
  {name: 'origin', why: 'inside the office, push in as he is introduced', keys: [
    K(SHOT_REAL.origin, 'banker', 'FS', -12, 6, 44, {push: 1.06, settle: [0.08, 0.5]}),
    K(T('origin', 'شركة'), 'banker', 'MS', -16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06}),
  ]},
  {name: 'office', why: 'ordinary morning: file handover across the desk', keys: [
    K(SHOT_REAL.office, ['banker', 'shopper2'], 'FS', 12, 6, 44, {push: 1.05}),
    K(T('office', 'ضروري'), 'banker', 'MCU', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
  ]},
  {name: 'boom', why: 'flash, whip to his face, he ducks under the desk', keys: [
    K(SHOT_REAL.boom, 'banker', 'MS', -12, 4, 40, {push: 1.04}),
    K(T('boom', 'بوووم'), 'banker', 'MS', -20, 4, 40, {move: 'whip', lead: 0.15, dur: 0.35, push: 1.04}),
  ]},
  {name: 'aftermath', why: 'wide ruined street, arc in on him walking through the dust', keys: [
    K(SHOT_REAL.aftermath, ['banker', 'man', 'woman'], 'WS', 10, 9, 46, {push: 1.05}),
    K(T('aftermath', 'بالغبرة'), 'banker', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06}),
  ]},
  {name: 'cliff', why: 'cliffhanger: the second city was waiting, cloud looming', keys: [
    K(SHOT_REAL.cliff, 'banker', 'MCU', 14, 4, 40, {push: 1.12}),
  ]},
];

export const KICKS: Kick[] = [{t: T('boom', 'بوووم'), a: 2.6, z: 0.12}];
export const WHIPS: Whip[] = [{t: T('boom', 'بوووم'), s: 0.6}];
export const FLASHES: Flash[] = [{t: T('boom', 'بوووم'), a: 1}];
