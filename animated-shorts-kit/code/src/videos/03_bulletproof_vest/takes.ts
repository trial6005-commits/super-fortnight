// Camera plan for 03_bulletproof_vest — synced to the 58.28s Moroccan Darija voiceover!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  vest_hook: [[28.2, 1.0, 5.75], 0.45],
};

export const TAKES: Take[] = [
  // 1. HOOK (0.0-5.45s): Priest + Cop + revolver + silk vest -> arc & push in on Priest on "تيريو فيا!"
  {name: 'hook', why: 'hook: establish Priest + Cop + gun, push in on Priest challenging them', keys: [
    K(R.hook, ['preacher', 'cop'], 'FS', 12, 7, 44, {push: 1.07, settle: [0.08, 0.5]}),
    K(R.hook + 3.0, 'preacher', 'MCU', -16, 4, 38, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.1}),
  ]},

  // 2. MAYOR (5.45-10.2s): Shocked Priest + mourning crowd
  {name: 'mayor', why: 'shock after assassination -> push in on Zeglen', keys: [
    K(R.mayor, ['preacher', 'banker'], 'FS', -14, 6, 42, {push: 1.06}),
    K(R.mayor + 2.2, 'preacher', 'MCU', 14, 4, 38, {move: 'arc', lead: 0.3, dur: 0.75, push: 1.09}),
  ]},

  // 3. TRIALS (10.2-15.8s): Failed iron, cotton, wool samples on table
  {name: 'trials', why: 'show Zeglen testing iron, cotton, and wool and failing', keys: [
    K(R.trials, 'preacher', 'FS', 14, 7, 48, {sx: -0.12, push: 1.06}),
    K(R.trials + 2.8, 'preacher', 'MS', -10, 5, 44, {sx: -0.12, move: 'arc', lead: 0.3, dur: 0.8, push: 1.08}),
  ]},

  // 4. SILK (15.8-18.4s): Eureka lightbulb -> push in on Zeglen + silk vest
  {name: 'silk', why: 'eureka moment discovering silk', keys: [
    K(R.silk, 'preacher', 'MS', 12, 4, 44, {sx: -0.12, push: 1.1}),
  ]},

  // 5. POLICE (18.4-22.2s): Zeglen arrives at the police & skeptics
  {name: 'police', why: 'Zeglen presents silk vest to police and skeptics', keys: [
    K(R.police, ['preacher', 'cop', 'banker'], 'FS', -12, 7, 46, {push: 1.06}),
  ]},

  // 6. LAUGH (22.2-29.8s): Skeptics laugh -> arc to Zeglen rejected
  {name: 'laugh', why: 'skeptics mock silk -> swing back to Zeglen', keys: [
    K(R.laugh, ['banker', 'rancher'], 'FS', 14, 6, 42, {push: 1.06}),
    K(R.laugh + 3.4, 'preacher', 'MCU', -14, 4, 38, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.09}),
  ]},

  // 7. STAND (29.8-36.8s): Golden hour — Zeglen stands in the square -> push in on "تيري فصدري!"
  {name: 'stand', why: 'live-fire standoff: Priest vs Cop, push in on Priest', keys: [
    K(R.stand, ['preacher', 'cop'], 'FS', -14, 7, 44, {push: 1.06}),
    K(R.stand + 3.8, 'preacher', 'MCU', 14, 4, 38, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.1}),
  ]},

  // 8. SHOT (36.8-42.8s): Cop aims -> pulls trigger -> BOOM & smoke!
  {name: 'shot', why: 'Cop aims and fires across the square -> pull-back reveal on smoke', keys: [
    K(R.shot, 'cop', 'MCU', -18, 4, 38, {push: 1.08}),
    K(R.shot + 2.8, ['preacher', 'cop'], 'FS', 10, 7, 46, {move: 'pullpush', lead: 0.25, dur: 0.65, push: 1.05}),
  ]},

  // 9. ALIVE (42.8-46.2s): Zeglen standing completely unharmed!
  {name: 'alive', why: 'reveal Zeglen unharmed and grinning', keys: [
    K(R.alive, 'preacher', 'MCU', -14, 4, 38, {push: 1.12}),
  ]},

  // 10. SECRET (46.2-51.8s): Zeglen + 3D Silk-Net diagram explaining how woven silk stops bullets
  {name: 'secret', why: 'explain the silk net physics next to the 3D diagram', keys: [
    K(R.secret, 'preacher', 'FS', 10, 6, 48, {sx: -0.12, push: 1.08}),
  ]},

  // 11. ENDING (51.8-58.6s): Skeptics speechless -> final proud push-in on Zeglen!
  {name: 'ending', why: 'punchline: skeptics speechless -> push in on Zeglen and his vest', keys: [
    K(R.ending, ['banker', 'rancher', 'cop'], 'FS', 12, 7, 44, {push: 1.05}),
    K(R.ending + 2.5, 'preacher', 'MCU', -14, 4, 38, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.12}),
  ]},
];

export const KICKS: Kick[] = [{t: R.shot + 3.07, a: 0.45, z: 0.04}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.shot + 3.07, a: 0.65}];
