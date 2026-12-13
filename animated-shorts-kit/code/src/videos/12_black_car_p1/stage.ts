import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), t = f/30, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};
  // parked background cars
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'});
  K.push({p: [15.75, 0, 9.45], ry: Math.PI, col: '#5a3a2a'});
  // the black car (story car) - position changes by beat (kept off camera-subject line in close shots)
  const wide = (s.name === 'hook' || s.name === 'engine' || s.name === 'return');
  const blackX = s.name === 'hook' ? 33 : s.name === 'routine' ? 34 : s.name === 'engine' ? 30 - Math.min(4, (t-14.5)*0.8) : s.name === 'gone' ? 40 : s.name === 'return' ? 35 : 35;
  const blackZ = 10.2;
  if (s.name !== 'gone') K.push({p: [blackX, 0, blackZ], ry: Math.PI, col: '#14141a', spin: s.name === 'engine' ? (t-14.5)*2 : s.name === 'return' ? (t-43)*0.8 : 0});

  switch (s.name) {
    case 'hook':
      P.push({who: 'youngman', p: [27.3, 0, 6.4], act: 'idle', expr: 'worried', gaze: 'cam'});
      P.push({who: 'oldman', p: [29.2, 0, 6.4], act: 'walk', expr: 'neutral'});
      break;
    case 'routine':
      P.push({who: 'youngman', p: [27.5, 0, 6.4], act: 'tired', expr: 'tired', gaze: 'cam'});
      break;
    case 'engine':
      P.push({who: 'youngman', p: [27.3, 0, 6.4], act: 'think', expr: 'shock', sweat: true});
      break;
    case 'gone':
      P.push({who: 'youngman', p: [27.5, 0, 6.4], act: 'shrug', expr: 'worried', gaze: 'cam'});
      P.push({who: 'oldman', p: [31.5, 0, 6.4], act: 'idle', expr: 'neutral'}); // barber absent feel? keep simple
      break;
    case 'return':
      P.push({who: 'youngman', p: [27.2, 0, 6.4], act: 'idle', expr: 'shock', sweat: true});
      break;
    case 'cliff':
      P.push({who: 'youngman', p: [27.0, 0, 6.4], act: 'slump', expr: 'shock', sweat: true, gaze: 'cam'});
      break;
  }
  autoGaze(P, Mt);
  const clock = s.name === 'gone' ? 9.5 : 2.0 + (f/30)/120;
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock, nStoryCars: K.length};
}
