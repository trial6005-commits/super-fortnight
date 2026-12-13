import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {mirror: [[-2.9, 1.62, 9.6], [0.2, 0.95, 0.6]]};
export const TAKES: Take[] = [
  {name: 'hook', why: 'dark salon, she stands before the draped walls', keys: [
    K(R.hook, 'youngwoman', 'FS', 8, 4, 44, {push: 1.08}),
    K(R.hook + 2.6, 'youngwoman', 'MCU', 2, 2, 36, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'return', why: 'she comes in through the dust toward the mirror wall', keys: [
    K(R.return, 'youngwoman', 'FS', 16, 3, 40, {push: 1.05}),
    K(R.return + 2.4, 'youngwoman', 'MS', 8, 2, 36, {move: 'pan', lead: 0.25, dur: 0.8})]},
  {name: 'dust', why: 'the dead house: wide, curtains, moon at the arch', keys: [
    K(R.dust, 'youngwoman', 'WS', -22, 5, 48, {push: 1.10}),
    K(R.dust + 3.2, 'youngwoman', 'MS', -6, 2, 38, {move: 'arc', lead: 0.3, dur: 1.0})]},
  {name: 'scoff', why: 'she scoffs at the curtains', keys: [
    K(R.scoff, 'youngwoman', 'MCU', 4, 2, 34, {push: 1.06}),
    K(R.scoff + 2.4, 'arms:youngwoman', 'MS', -12, 2, 36, {move: 'arc', lead: 0.2, dur: 0.7})]},
  {name: 'unveil', why: 'she pulls the black curtain off the big mirror', keys: [
    K(R.unveil, ['youngwoman', 'mirror'], 'MS', 0, 3, 38, {push: 1.08}),
    K(R.unveil + 3.0, 'mirror', 'MCU', 0, 1, 30, {move: 'dolly', lead: 0.2, dur: 0.8})]},
  {name: 'lag', why: 'her face, and the reflection a second behind', keys: [
    K(R.lag, 'youngwoman', 'CU', 6, 1, 30, {push: 1.10}),
    K(R.lag + 2.0, 'mirror', 'MS', 0, 1, 34, {move: 'pan', lead: 0.2, dur: 0.7})]},
  {name: 'smile', why: 'she smiles — the glass does not', keys: [
    K(R.smile, 'youngwoman', 'CU', -4, 1, 28, {push: 1.08}),
    K(R.smile + 2.2, 'mirror', 'MS', 0, 1, 32, {move: 'pan', lead: 0.2, dur: 0.7})]},
  {name: 'turn', why: 'she turns to look behind her', keys: [
    K(R.turn, 'youngwoman', 'MS', -9, 2, 36, {push: 1.06}),
    K(R.turn + 1.4, 'youngwoman', 'MS', -12, 2, 34)]},
  {name: 'voice', why: '“do not turn” — her face, then the glass', keys: [
    K(R.voice, 'youngwoman', 'CU', 2, 1, 28, {push: 1.12}),
    K(R.voice + 2.4, 'mirror', 'MCU', 0, 1, 26, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
