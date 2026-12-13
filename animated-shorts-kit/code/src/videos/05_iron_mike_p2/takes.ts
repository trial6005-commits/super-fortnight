// Camera plan for 05_iron_mike_p2 — synced to the 42.76s Moroccan Darija voiceover!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'hook', why: 'hook: Mike still alive after taxi hit', keys: [
    K(R.hook, 'oldman', 'FS', 14, 7, 44, {push: 1.09, settle: [0.08, 0.5]}),
  ]},
  {name: 'hosp', why: 'nurse tends to injured Mike', keys: [
    K(R.hosp, ['oldman', 'nurse'], 'FS', -12, 6, 42, {push: 1.08}),
  ]},
  {name: 'gas', why: 'gang panics and plots the gas', keys: [
    K(R.gas, ['banker', 'rancher', 'man'], 'FS', 12, 7, 44, {push: 1.06}),
    K(R.gas + 4.8, 'banker', 'MCU', -14, 4, 38, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.1}),
  ]},
  {name: 'cash', why: 'gang celebrates with the $3,500 cash', keys: [
    K(R.cash, ['banker', 'rancher', 'man'], 'FS', -10, 7, 44, {push: 1.09}),
  ]},
  {name: 'rumor', why: 'neighbors gossip, cop hears the rumor', keys: [
    K(R.rumor, ['youngwoman', 'woman', 'cop'], 'FS', 12, 7, 46, {push: 1.07}),
  ]},
  {name: 'probe', why: 'police investigate and confront gang leader', keys: [
    K(R.probe, ['cop', 'banker'], 'FS', -12, 6, 42, {push: 1.09}),
  ]},
  {name: 'ending', why: 'justice served: gang arrested', keys: [
    K(R.ending, ['cop', 'banker', 'rancher', 'man'], 'FS', 10, 7, 46, {push: 1.06}),
    K(R.ending + 3.8, 'cop', 'MCU', -14, 4, 38, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.1}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
