import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'turn', why: 'he turns: pull back and the dog is there', keys: [
    K(R.turn, 'kid', 'MCU', 8, 3, 36, {push: 1.10}),
    K(R.turn + 2.6, 'kid', 'FS', 4, 5, 46, {move: 'pullpush', lead: 0.2, dur: 0.9, push: 0.96})]},
  {name: 'shepherd', why: 'the old man with the lamp arrives', keys: [
    K(R.shepherd, ['kid', 'oldman'], 'FS', -6, 5, 46, {push: 1.06}),
    K(R.shepherd + 2.8, 'oldman', 'MS', -14, 3, 40, {move: 'pan', lead: 0.25, dur: 0.8})]},
  {name: 'dawn', why: 'first light: the two of them walk down', keys: [
    K(R.dawn, ['kid', 'oldman'], 'WS', 10, 8, 50, {push: 1.06}),
    K(R.dawn + 2.2, ['kid', 'oldman'], 'FS', 22, 6, 46, {move: 'arc', lead: 0.3, dur: 1.0})]},
  {name: 'closed', why: 'the pharmacy is shut', keys: [
    K(R.closed, 'kid', 'FS', 8, 5, 48, {push: 1.08})]},
  {name: 'knock', why: 'he knocks, a window opens', keys: [
    K(R.knock, 'kid', 'FS', -4, 5, 48, {push: 1.06}),
    K(R.knock + 2.2, 'teacher', 'MS', 34, 3, 40, {move: 'pan', lead: 0.2, dur: 0.7})]},
  {name: 'watch', why: 'the boy holds the watch up to the window (one take)', keys: [
    K(R.watch, 'kid', 'MS', -8, 3, 42, {push: 1.10})]},
  {name: 'gift', why: 'he gives him the box (one take: the hand-over, camera keeps creeping)', keys: [
    K(R.gift, 'teacher', 'MS', 36, 3, 38, {push: 1.07})]},
  {name: 'drive', why: 'the car reaches the village', keys: [
    K(R.drive, 'kid', 'FS', -10, 4, 46, {push: 1.06}),
    K(R.drive + 2.4, 'kid', 'MS', 6, 2, 38, {move: 'pan', lead: 0.2, dur: 0.8})]},
  {name: 'later', why: 'home at dawn, the box in his hand', keys: [
    K(R.later, 'kid', 'WS', 8, 6, 46, {push: 1.06})]},
  {name: 'doctor', why: '20 years later: the clinic, the doctor at the door', keys: [
    K(R.doctor, 'goldman', 'FS', 6, 6, 48, {push: 1.08})]},
  {name: 'end', why: 'his first free patient', keys: [
    K(R.end, ['goldman', 'oldman'], 'FS', -8, 4, 44, {push: 1.06}),
    K(R.end + 2.0, 'oldman', 'MCU', -14, 2, 34, {move: 'arc', lead: 0.2, dur: 0.8})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
