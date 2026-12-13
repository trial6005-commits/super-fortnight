// Camera grammar for Part 1: frames Karim TOGETHER with the Red Car (12.4, 9.45) & Street Clock (10.6, 7.75)!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  redcar: [[11.6, 0.9, 9.2], 0.85],
  clock: [[10.6, 2.4, 7.75], 0.55],
};

export const TAKES: Take[] = [
  // 1. ENTER: Establishing push-in on Karim entering the dark street
  {name: 'enter', why: 'establish Karim entering the empty dark street', keys: [
    K(R.enter, 'youngman', 'FS', -20, 8, 46, {push: 1.07, settle: [0.08, 0.5]}),
    K(R.enter + 3.2, 'youngman', 'MS', -12, 5, 42, {move: 'arc', lead: 0.35, dur: 0.9, push: 1.08}),
  ]},

  // 2. FOG: Low tracking arc through the drifting sidewalk fog
  {name: 'fog', why: 'track Karim through the drifting fog', keys: [
    K(R.fog, 'youngman', 'MS', -22, 5, 42, {push: 1.06}),
    K(R.fog + 2.8, 'youngman', 'MCU', -12, 4, 38, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.08}),
  ]},

  // 3. CAR 1: Karim walking past the Red Car & Street Clock -> arc to show BOTH clearly!
  {name: 'car1', why: 'hero reveal: Karim passing the Red Car and the Street Clock stuck at 2:00', keys: [
    K(R.car1, ['youngman', 'prop:redcar'], 'FS', -24, 9, 52, {push: 1.05}),
    K(R.car1 + 2.8, ['prop:clock', 'prop:redcar'], 'FS', -22, 8, 50, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.06}),
  ]},

  // 4. CAR 2: Same spot again! Frame Karim + Red Car -> snap arc tight on Karim's disbelief
  {name: 'car2', why: 'second loop: same Red Car & Clock, Karim freezes in shock', keys: [
    K(R.car2, ['youngman', 'prop:redcar'], 'FS', -24, 9, 52, {push: 1.05}),
    K(R.car2 + 2.6, 'youngman', 'MCU', -14, 4, 38, {move: 'arc', lead: 0.3, dur: 0.75, push: 1.1}),
  ]},

  // 5. CAR 3: 3rd loop! Fast walk -> pull-back revealing the Red Car right in front of him again!
  {name: 'car3', why: 'third loop: pull-back reveal of the exact same Red Car', keys: [
    K(R.car3, 'youngman', 'MS', -16, 5, 42, {push: 1.08}),
    K(R.car3 + 2.8, ['youngman', 'prop:redcar'], 'FS', -24, 9, 52, {move: 'pullpush', lead: 0.35, dur: 0.85, push: 1.06}),
  ]},

  // 6. LIGHTS: Lights flicker out, shadowy pursuer approaches from behind!
  {name: 'lights', why: 'blackout flicker + shadowy pursuer walking closer behind Karim', keys: [
    K(R.lights, ['preacher', 'youngman'], 'FS', -14, 7, 46, {push: 1.08}),
    K(R.lights + 3.2, 'preacher', 'MS', -12, 5, 40, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.1}),
  ]},

  // 7. CLIFF: Tight suspenseful push-in on pursuer & terrified Karim
  {name: 'cliff', why: 'cliffhanger: pursuer closing in', keys: [
    K(R.cliff, ['preacher', 'youngman'], 'FS', -12, 6, 42, {push: 1.12}),
  ]},
];

export const KICKS: Kick[] = [{t: R.lights + 0.1, a: 0.3, z: 0.03}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: R.lights + 0.1, a: 0.45},
  {t: R.lights + 0.65, a: 0.35},
  {t: R.lights + 1.1, a: 0.5},
];
