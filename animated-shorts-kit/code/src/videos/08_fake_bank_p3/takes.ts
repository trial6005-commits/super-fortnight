import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'hook', why: 'hook: 50 angry people outside empty fake bank', keys: [
    K(R.hook, ['rancher', 'man', 'youngman'], 'FS', 12, 7, 46, {push: 1.08, settle: [0.08, 0.5]}),
  ]},
  {name: 'lie', why: 'con artist calmly lies that the system is down', keys: [
    K(R.lie, ['youngman', 'rancher'], 'FS', -12, 7, 44, {push: 1.08}),
  ]},
  {name: 'flee', why: 'packs the cash and slips out the back', keys: [
    K(R.flee, 'youngman', 'MCU', 14, 4, 38, {push: 1.1}),
  ]},
  {name: 'closed', why: 'next morning: shop is closed and sign is gone', keys: [
    K(R.closed, ['rancher', 'woman'], 'FS', -10, 7, 44, {push: 1.07}),
  ]},
  {name: 'caught', why: 'police catch him at the train station', keys: [
    K(R.caught, ['cop', 'youngman'], 'FS', 12, 6, 44, {push: 1.09}),
  ]},
  {name: 'court', why: 'courtroom punchline: their greed opened the bank', keys: [
    K(R.court, ['preacher', 'youngman'], 'FS', -12, 6, 44, {push: 1.08}),
  ]},
  {name: 'ending', why: 'sentenced to prison', keys: [
    K(R.ending, ['cop', 'youngman'], 'FS', 10, 6, 44, {push: 1.1}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
