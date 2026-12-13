import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'hook', keys: [K(R.hook, ['banker', 'rancher'], 'FS', 12, 7, 44, {push: 1.08, settle: [0.08, 0.5]})]},
  {name: 'repeat', why: 'repeat', keys: [K(R.repeat, ['youngman', 'man'], 'FS', -12, 7, 44, {push: 1.08})]},
  {name: 'hunt', why: 'hunt', keys: [K(R.hunt, ['cop', 'woman'], 'FS', 12, 7, 44, {push: 1.07})]},
  {name: 'cliff', why: 'cliff', keys: [K(R.cliff, ['youngman', 'shopper2'], 'FS', -12, 6, 44, {push: 1.1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
