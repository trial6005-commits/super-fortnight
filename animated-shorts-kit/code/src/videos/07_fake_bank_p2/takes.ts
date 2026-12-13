import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'hook', why: 'hook: real bank manager deposits his own cash', keys: [
    K(R.hook, ['banker', 'youngman'], 'FS', 12, 7, 44, {push: 1.08, settle: [0.08, 0.5]}),
  ]},
  {name: 'pitch', why: 'con artist shows cash and pitches gold investment', keys: [
    K(R.pitch, ['youngman', 'banker'], 'FS', -12, 7, 44, {push: 1.07}),
  ]},
  {name: 'greed', why: 'bank manager gets greedy', keys: [
    K(R.greed, 'banker', 'MCU', 14, 4, 38, {push: 1.1}),
  ]},
  {name: 'boom', why: 'Ponzi scheme explodes in popularity', keys: [
    K(R.boom, ['youngman', 'rancher', 'man'], 'FS', -10, 7, 46, {push: 1.07}),
  ]},
  {name: 'crash', why: '50 angry customers demand their money at once', keys: [
    K(R.crash, ['rancher', 'man', 'woman', 'youngman'], 'FS', 10, 7, 48, {push: 1.07}),
  ]},
  {name: 'cliff', why: 'cliffhanger: how does he escape?', keys: [
    K(R.cliff, 'youngman', 'MCU', -14, 4, 38, {push: 1.12}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
