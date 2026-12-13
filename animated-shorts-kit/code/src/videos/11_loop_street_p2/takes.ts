import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'run', why: 'Karim sprints down the dark street, pursuer behind', keys: [
    K(R.run, ['youngman', 'preacher'], 'FS', -22, 8, 46, {push: 1.07, settle: [0.08, 0.5]}),
  ]},
  {name: 'storefront', why: 'Karim runs up to the lit GROCERY storefront', keys: [
    K(R.storefront, 'youngman', 'FS', 14, 7, 46, {push: 1.08}),
  ]},
  {name: 'inside', why: 'inside the 3D grocery store: Karim & unblinking cashier beside counter', keys: [
    K(R.inside, ['youngman', 'goldman'], 'FS', 8, 7, 50, {push: 1.06}),
  ]},
  {name: 'plea', why: 'Karim begs the cashier for help', keys: [
    K(R.plea, 'youngman', 'MCU', -8, 4, 42, {push: 1.09}),
  ]},
  {name: 'robot', why: 'unblinking cashier says coldly: Welcome, it is 2:00', keys: [
    K(R.robot, 'goldman', 'MCU', 8, 4, 42, {push: 1.1}),
  ]},
  {name: 'repeat', why: 'two-shot inside store as cashier repeats word for word', keys: [
    K(R.repeat, ['youngman', 'goldman'], 'FS', 6, 6, 50, {push: 1.08}),
  ]},
  {name: 'window', why: 'Karim turns to look out the front window', keys: [
    K(R.window, 'youngman', 'MS', -6, 5, 44, {push: 1.1}),
  ]},
  {name: 'doppel', why: 'CLIFFHANGER: Karim doppelganger standing outside in the dark staring back!', keys: [
    K(R.doppel, 'youngman', 'MS', 0, 5, 40, {push: 1.18}),
  ]},
];

export const KICKS: Kick[] = [{t: R.doppel + 0.05, a: 0.35, z: 0.03}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
