import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'hook', keys: [K(R.hook, ['preacher', 'youngman'], 'FS', 12, 7, 44, {push: 1.08, settle: [0.08, 0.5]})]},
  {name: 'ask', why: 'ask', keys: [K(R.ask, 'youngman', 'MCU', -14, 4, 38, {push: 1.09})]},
  {name: 'face', why: 'face', keys: [K(R.face, ['preacher', 'youngman'], 'FS', 12, 7, 44, {push: 1.08})]},
  {name: 'secret', why: 'secret', keys: [K(R.secret, 'preacher', 'MCU', -14, 4, 38, {push: 1.1})]},
  {name: 'boom', why: 'boom', keys: [K(R.boom, 'youngman', 'MCU', 14, 4, 38, {push: 1.12})]},
  {name: 'ending', why: 'ending', keys: [K(R.ending, 'goldman', 'FS', 10, 6, 44, {push: 1.08})]},
];
export const KICKS: Kick[] = [{t: R.boom + 0.05, a: 0.5, z: 0.05}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.boom + 0.05, a: 0.85}];
