// staging part 1: village lane at night, the room (grandmother in the chair), then the mountain path
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};
  switch (s.name) {
    case 'hook':      // the lane, he is already walking, mountains behind
      P.push({who: 'kid', p: [-9.0, 0, 1.4], ...seq(lf, [[0, 'walk', 'worried']]), gaze: 'cam'});
      P.push({who: 'woman', p: [-5.4, 0, -4.1], act: 'idle', expr: 'sad', bg: true, gaze: [-9, 0, 1.4]});
      break;
    case 'village':   // wide: one door lit, the rest of the village asleep
      P.push({who: 'kid', p: [-8.4, 0, 1.0], ...seq(lf, [[0, 'walk', 'worried']])});
      P.push({who: 'woman', p: [-5.4, 0, -4.0], act: 'idle', expr: 'sad', bg: true, gaze: [-8.4, 0, 1.0]});
      break;
    case 'night':     // inside: grandmother in the chair, mother standing, boy at the edge
      P.push({who: 'grandma', p: [31.8, 0, -1.5], sit: true, act: 'slump', expr: 'tired'});
      P.push({who: 'woman', p: [34.0, 0, -1.0], act: 'idle', expr: 'worried', gaze: [31.8, 0, -1.5]});
      P.push({who: 'kid', p: [34.7, 0, 0.4], act: 'idle', expr: 'worried', gaze: [31.8, 0, -1.5]});
      break;
    case 'insulin':   // the empty box on the table
      P.push({who: 'grandma', p: [31.8, 0, -1.5], sit: true, act: 'slump', expr: 'tired'});
      P.push({who: 'woman', p: [34.1, 0, -0.7], act: 'talk', expr: 'sad', gaze: [32.9, 0.8, -0.4]});
      P.push({who: 'kid', p: [33.5, 0, 0.5], act: 'idle', expr: 'sad', gaze: [32.9, 0.8, -0.4]});
      break;
    case 'mother':    // she tells him he is too small
      P.push({who: 'grandma', p: [31.8, 0, -1.5], sit: true, act: 'slump', expr: 'tired'});
      P.push({who: 'woman', p: [34.2, 0, -0.9], act: 'talk', expr: 'worried', gaze: [33.4, 0, 0.5]});
      P.push({who: 'kid', p: [33.4, 0, 0.5], act: 'talk', expr: 'worried', gaze: [34.2, 0, -0.9]});
      break;
    case 'choice':    // he looks at her, then decides
      P.push({who: 'grandma', p: [31.8, 0, -1.5], sit: true, act: 'slump', expr: 'tired'});
      P.push({who: 'woman', p: [34.4, 0, -0.6], act: 'idle', expr: 'sad', bg: true});
      P.push({who: 'kid', p: [32.55, 0, 0.45], act: 'think', expr: 'worried', gaze: [31.8, 0.4, -1.5]});
      break;
    case 'leave':     // door of the house, lamp in his hand
      P.push({who: 'kid', p: [-6.3, 0, -3.0], ...seq(lf, [[0, 'walk', 'proud'], [40, 'walk', 'worried']])});
      P.push({who: 'woman', p: [-6.9, 0, -3.95], act: 'idle', expr: 'sad', gaze: [-6.3, 0, -3.0]});
      break;
    case 'walk':      // the path, he walks into the wind
      P.push({who: 'kid', p: [77.6, 0, 0.2 + Math.min(3.0, lf * 0.045)], act: 'walk', expr: 'worried'});
      break;
    case 'dark':      // the flame dies
      P.push({who: 'kid', p: [77.5, 0, 0.6], act: 'idle', expr: 'surprised', gaze: 'cam'});
      break;
    case 'stones':    // a stone moves behind him
      P.push({who: 'kid', p: [77.4, 0, 0.3], ...seq(lf, [[0, 'idle', 'surprised'], [26, 'lookSide', 'worried'], [58, 'idle', 'worried']])});
      break;
    case 'stop':      // he stops, so does the sound
      P.push({who: 'kid', p: [77.4, 0, 0.2], act: 'idle', expr: 'shock', sweat: true, gaze: 'cam'});
      break;
    case 'cliff':     // the shape behind him
      P.push({who: 'kid', p: [77.4, 0, 0.1], act: 'idle', expr: 'shock', sweat: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 4 + (f / 30) / 3600, nStoryCars: K.length};
}
