import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'hook', keys: [K(R.hook, ['youngman', 'shopper2'], 'FS', 12, 7, 44, {push: 1.08, settle: [0.08, 0.5]})]},
  {name: 'suit', why: 'suit', keys: [K(R.suit, 'youngman', 'MCU', -14, 4, 38, {push: 1.1})]},
  {name: 'pitch', why: 'pitch', keys: [K(R.pitch, ['youngman', 'rancher'], 'FS', 12, 7, 44, {push: 1.07})]},
  {name: 'deal', why: 'deal', keys: [K(R.deal, ['youngman', 'rancher'], 'FS', -12, 7, 44, {push: 1.08})]},
  {name: 'cliff', why: 'cliff', keys: [K(R.cliff, ['banker', 'rancher'], 'FS', 12, 6, 44, {push: 1.1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
