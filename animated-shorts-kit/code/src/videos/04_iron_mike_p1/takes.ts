// Camera plan for 04_iron_mike_p1 — synced to the 52.04s Moroccan Darija voiceover!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  // 1. HOOK (0.0-6.6s): Mike raising a glass/hand + shocked gang -> push in on Mike's grin
  {name: 'hook', why: 'hook: Mike unbreakable with poison bottle + shocked gang', keys: [
    K(R.hook, ['oldman', 'banker', 'rancher'], 'FS', 12, 7, 46, {push: 1.07, settle: [0.08, 0.5]}),
    K(R.hook + 3.4, 'oldman', 'MCU', -14, 4, 38, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.1}),
  ]},

  // 2. MIKE (6.6-10.7s): Poor old Mike walking on the sidewalk
  {name: 'mike', why: 'introduce old Michael Malloy', keys: [
    K(R.mike, 'oldman', 'MS', 14, 5, 42, {push: 1.08}),
  ]},

  // 3. PLOT (10.7-18.2s): Three friends scheming for $3,500
  {name: 'plot', why: 'three friends plot the $3,500 insurance scam', keys: [
    K(R.plot, ['banker', 'rancher', 'man'], 'FS', -12, 7, 44, {push: 1.06}),
    K(R.plot + 3.5, 'banker', 'MCU', 14, 4, 38, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.09}),
  ]},

  // 4. TRY 1 (18.2-25.0s): Poisoned alcohol -> Mike smiles
  {name: 'try1', why: 'attempt 1: poison bottle -> Mike grins, gang shocked', keys: [
    K(R.try1, ['oldman', 'banker'], 'FS', 12, 7, 44, {push: 1.06}),
    K(R.try1 + 3.4, 'oldman', 'MCU', -14, 4, 38, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.1}),
  ]},

  // 5. TRY 2 (25.0-31.3s): Spoiled sardines -> Mike asks for more
  {name: 'try2', why: 'attempt 2: spoiled sardines -> Mike loves it', keys: [
    K(R.try2, ['oldman', 'rancher'], 'FS', -12, 7, 44, {push: 1.06}),
    K(R.try2 + 3.2, 'oldman', 'MCU', 14, 4, 38, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.1}),
  ]},

  // 6. TRY 3 (31.3-40.9s): Winter snowbank -> Mike walks back in!
  {name: 'try3', why: 'attempt 3: snowbank -> Mike walks back in unfazed', keys: [
    K(R.try3, ['oldman', 'banker', 'man'], 'FS', 10, 7, 46, {push: 1.05}),
    K(R.try3 + 5.2, 'oldman', 'MCU', -14, 4, 38, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.1}),
  ]},

  // 7. TAXI (40.9-47.4s): Gang furious, yellow taxi speeds down the street toward Mike!
  {name: 'taxi', why: 'gang snaps, yellow taxi speeds toward Mike', keys: [
    K(R.taxi, 'banker', 'MCU', 14, 5, 40, {push: 1.06}),
    K(R.taxi + 2.6, 'oldman', 'FS', -16, 7, 44, {move: 'pullpush', lead: 0.35, dur: 0.85, push: 1.08}),
  ]},

  // 8. CLIFF (47.4-52.35s): BOOM! Cliffhanger on shocked gang
  {name: 'cliff', why: 'cliffhanger: BOOM! Did he survive?', keys: [
    K(R.cliff, ['banker', 'rancher'], 'FS', 12, 6, 42, {push: 1.12}),
  ]},
];

export const KICKS: Kick[] = [{t: R.cliff + 0.05, a: 0.55, z: 0.05}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.cliff + 0.05, a: 0.75}];
