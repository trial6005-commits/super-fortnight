import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'hook', why: 'hook: con artist with fake bank and cash', keys: [
    K(R.hook, ['youngman', 'shopper2'], 'FS', 12, 7, 44, {push: 1.08, settle: [0.08, 0.5]}),
  ]},
  {name: 'broke', why: 'broke con artist gets an idea', keys: [
    K(R.broke, 'youngman', 'MCU', -14, 4, 38, {push: 1.1}),
  ]},
  {name: 'setup', why: 'fancy shop with 20% profit sign', keys: [
    K(R.setup, 'youngman', 'FS', 12, 6, 44, {push: 1.07}),
  ]},
  {name: 'day1', why: 'first customer brings $1000', keys: [
    K(R.day1, ['youngman', 'shopper2'], 'FS', -12, 7, 44, {push: 1.08}),
  ]},
  {name: 'day2', why: 'crowd rushes in with cash', keys: [
    K(R.day2, ['youngman', 'rancher', 'man', 'woman'], 'FS', 10, 7, 46, {push: 1.07}),
  ]},
  {name: 'manager', why: 'real bank manager storms across the street', keys: [
    K(R.manager, ['banker', 'youngman'], 'FS', -12, 6, 44, {push: 1.08}),
  ]},
  {name: 'cliff', why: 'cliffhanger: exposed or fooled?', keys: [
    K(R.cliff, ['banker', 'youngman'], 'FS', 12, 6, 42, {push: 1.1}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
