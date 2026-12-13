import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'hook', keys: [K(R.hook, ['youngman', 'shopper2'], 'FS', 12, 7, 44, {push: 1.08, settle: [0.08, 0.5]})]},
  {name: 'trap', why: 'trap', keys: [K(R.trap, ['cop', 'youngman'], 'FS', -12, 6, 44, {push: 1.09})]},
  {name: 'court', why: 'court', keys: [K(R.court, ['preacher', 'youngman'], 'FS', 12, 6, 44, {push: 1.08})]},
  {name: 'ending', why: 'ending', keys: [K(R.ending, ['cop', 'youngman'], 'FS', -10, 6, 44, {push: 1.1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
