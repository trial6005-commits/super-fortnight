// staging part 2: the dog on the path, the pharmacy window, the drive home, the clinic 20 years later
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {carOn, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const CAR: Key[] = [[0, 14, -0.6], [70, 3, -0.6], [146, -9, -0.6]];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};
  switch (s.name) {
    case 'turn':      // he turns: eyes in the dark
      P.push({who: 'kid', p: [77.4, 0, 0.6], ...seq(lf, [[0, 'lookSide', 'surprised']]), gaze: 'cam'});
      break;
    case 'shepherd':  // the old shepherd and his lamp
      P.push({who: 'kid', p: [77.4, 0, 0.7], act: 'idle', expr: 'surprised', gaze: [78.8, 0, 2.0]});
      P.push({who: 'oldman', p: [78.8, 0, 2.1], ...seq(lf, [[0, 'walk', 'neutral'], [70, 'idle', 'happy']]), gaze: [77.4, 0, 0.7]});
      break;
    case 'dawn':      // two of them walking down
      P.push({who: 'kid', p: [77.9, 0, -0.6], act: 'tiredWalk', expr: 'worried'});
      P.push({who: 'oldman', p: [78.7, 0, 0.2], act: 'walk', expr: 'neutral'});
      break;
    case 'closed':    // the pharmacy is shut
      P.push({who: 'kid', p: [129.9, 0, 2.5], act: 'idle', expr: 'sad', gaze: [130.7, 1.4, 0.5]});
      break;
    case 'knock':     // he knocks until a window opens
      P.push({who: 'kid', p: [129.9, 0, 2.5], ...seq(lf, [[0, 'point', 'sad'], [50, 'idle', 'surprised']]), gaze: [131.2, 1.5, 0.5]});
      P.push({who: 'teacher', p: [131.2, 0, -0.9], act: 'idle', expr: 'tired', gaze: [130.7, 0, 1.2]});
      break;
    case 'watch':     // the watch for the medicine
      P.push({who: 'kid', p: [129.9, 0, 2.45], act: 'present', expr: 'sad', gaze: [131.2, 1.2, 0.6]});
      P.push({who: 'teacher', p: [131.2, 0, -0.8], act: 'idle', expr: 'surprised', gaze: [130.9, 0.9, 1.0]});
      break;
    case 'gift':      // the pharmacist gives in
      P.push({who: 'kid', p: [129.9, 0, 2.45], act: 'idle', expr: 'surprised', gaze: [131.1, 1.2, 0.6]});
      P.push({who: 'teacher', p: [131.1, 0, -0.6], act: 'talk', expr: 'sad', gaze: [130.7, 0, 1.05]});
      break;
    case 'drive':     // the car brings them back to the village
      P.push({who: 'kid', p: [-9.6, 0, 1.9], act: 'idle', expr: 'happy', gaze: [0, 0, -0.6]});
      K.push(carOn(CAR, lf, '#2f4f6a', Math.PI, 'teacher'));
      break;
    case 'later':     // walking home, box in hand
      P.push({who: 'kid', p: [-7.6, 0, -1.0], ...seq(lf, [[0, 'walk', 'happy']])});
      P.push({who: 'woman', p: [-5.9, 0, -4.2], act: 'idle', expr: 'happy', bg: true, gaze: [-7.6, 0, -1.0]});
      break;
    case 'doctor':    // 20 years later: Youssef, the doctor, opens the clinic
      P.push({who: 'goldman', p: [-40, 0, 4.3], act: 'proud', expr: 'proud', gaze: 'cam'});
      break;
    case 'end':       // the old pharmacist is his first free patient
      P.push({who: 'goldman', p: [-38.9, 0, 4.4], act: 'present', expr: 'happy', gaze: [-40.4, 0, 4.7]});
      P.push({who: 'oldman', p: [-40.4, 0, 4.7], sit: true, act: 'idle', expr: 'happy', gaze: [-38.9, 0, 4.4]});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 6 + (f / 30) / 3600, nStoryCars: K.length};
}
