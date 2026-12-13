import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'night lane, boy with the lamp under the mountain; push in on him', keys: [
    K(R.hook, ['kid'], 'FS', 10, 5, 46, {push: 1.10, settle: [0.05, 0.5]}),
    K(R.hook + 2.4, 'kid', 'MS', 3, 2, 38, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06}),
    K(R.hook + 4.6, 'kid', 'MCU', -8, 1, 34, {move: 'dolly', lead: 0.25, dur: 0.7})]},
  {name: 'village', why: 'the whole sleeping village, then the lit door', keys: [
    K(R.village, ['kid', 'woman'], 'WS', 6, 8, 50, {push: 1.05}),
    K(R.village + 2.6, 'woman', 'MS', -14, 4, 42, {move: 'pan', lead: 0.25, dur: 0.8})]},
  {name: 'night', why: 'the room: grandmother, mother, boy — travel from the chair to him', keys: [
    K(R.night, ['grandma', 'woman', 'kid'], 'FS', 4, 6, 44, {push: 1.05}),
    K(R.night + 2.0, 'grandma', 'MS', -8, 3, 40, {move: 'arc', lead: 0.3, dur: 0.8})]},
  {name: 'insulin', why: 'the empty box on the table, then his face', keys: [
    K(R.insulin, 'woman', 'MS', 10, 4, 40, {push: 1.06}),
    K(R.insulin + 1.9, 'kid', 'MCU', -6, 2, 36, {move: 'pan', lead: 0.2, dur: 0.7})]},
  {name: 'mother', why: '"you are too small" — two-shot then push on the boy', keys: [
    K(R.mother, ['woman', 'kid'], 'MS', 6, 3, 42, {push: 1.05}),
    K(R.mother + 2.7, 'kid', 'MCU', -10, 2, 36, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'choice', why: 'he looks at her, then he decides', keys: [
    K(R.choice, 'kid', 'MCU', 14, 3, 36, {push: 1.06}),
    K(R.choice + 1.7, 'grandma', 'MS', -6, 4, 38, {move: 'pan', lead: 0.2, dur: 0.7})]},
  {name: 'leave', why: 'the door: he steps out with the lamp', keys: [
    K(R.leave, ['kid', 'woman'], 'FS', 14, 5, 46, {push: 1.08}),
    K(R.leave + 2.4, 'kid', 'MS', 0, 3, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'walk', why: 'the path: wide, then travel with him into the wind', keys: [
    K(R.walk, 'kid', 'WS', 4, 6, 46, {push: 1.08}),
    K(R.walk + 2.1, 'kid', 'MS', -4, 3, 38, {move: 'dolly', lead: 0.3, dur: 0.9})]},
  {name: 'dark', why: 'the flame dies on his face', keys: [
    K(R.dark, 'kid', 'MCU', 6, 3, 36, {push: 1.10})]},
  {name: 'stones', why: 'a stone rolls behind him', keys: [
    K(R.stones, 'kid', 'MS', -8, 3, 38, {push: 1.06}),
    K(R.stones + 1.8, 'kid', 'MCU', 12, 2, 34, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.08})]},
  {name: 'stop', why: 'he stops, so does the sound', keys: [
    K(R.stop, 'kid', 'CU', 4, 2, 32, {push: 1.12})]},
  {name: 'cliff', why: 'pull back: the shape is standing behind him', keys: [
    K(R.cliff, 'kid', 'MCU', -14, 3, 38, {push: 1.08}),
    K(R.cliff + 1.7, 'kid', 'FS', 2, 4, 48, {move: 'pullpush', lead: 0.2, dur: 1.0, push: 0.92})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
