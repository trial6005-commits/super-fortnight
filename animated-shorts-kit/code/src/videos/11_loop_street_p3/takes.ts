import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  phone: [[9.15, 1.05, 6.3], 0.35],
};

export const TAKES: Take[] = [
  {name: 'stare', why: 'Karim frozen in terror inside the store', keys: [
    K(R.stare, 'youngman', 'MCU', 12, 4, 38, {push: 1.1, settle: [0.08, 0.5]}),
  ]},
  {name: 'ask', why: 'Karim confronts the cashier inside the store', keys: [
    K(R.ask, ['youngman', 'goldman'], 'FS', 8, 7, 50, {push: 1.07}),
  ]},
  {name: 'clock', why: 'cashier points up toward the wall clock', keys: [
    K(R.clock, 'goldman', 'MS', 8, 5, 44, {push: 1.1}),
  ]},
  {name: 'backdoor', why: 'Karim sprints straight down the open center aisle toward the back door', keys: [
    K(R.backdoor, 'youngman', 'FS', 4, 7, 48, {push: 1.08}),
  ]},
  {name: 'dawn', why: 'warm golden sunrise outside, Karim cheers in relief', keys: [
    K(R.dawn, 'youngman', 'FS', -16, 7, 44, {push: 1.08}),
  ]},
  {name: 'phone', why: 'TWIST: Karim + glowing phone stuck at 02:00 AM!', keys: [
    K(R.phone, ['youngman', 'prop:phone'], 'MCU', 10, 4, 42, {push: 1.12}),
  ]},
];

export const KICKS: Kick[] = [{t: R.phone + 1.4, a: 0.35, z: 0.03}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
