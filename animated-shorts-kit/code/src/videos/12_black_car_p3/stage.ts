import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), t = f/30, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'});
  K.push({p: [15.75, 0, 9.45], ry: Math.PI, col: '#5a3a2a'});
  // black car present at night shots, gone in morning - off-axis for close-ups
  if (s.name === 'resolve' || s.name === 'empty' || s.name === 'mirror' || s.name === 'loop') {
    K.push({p: [34.5, 0, 10.2], ry: Math.PI, col: '#14141a'});
  }
  switch (s.name) {
    case 'resolve':
      P.push({who: 'youngman', p: [27.4, 0, 6.4], act: 'walk', expr: 'worried', sweat: true, gaze: 'cam'});
      break;
    case 'empty':
      P.push({who: 'youngman', p: [26.4, 0, 7.6], act: 'think', expr: 'shock', sweat: true});
      break;
    case 'mirror':
      P.push({who: 'youngman', p: [26.2, 0, 7.8], act: 'shrug', expr: 'shock', sweat: true});
      break;
    case 'morning':
      P.push({who: 'youngman', p: [27.5, 0, 6.4], act: 'idle', expr: 'tired', gaze: 'cam'});
      break;
    case 'loop':
      P.push({who: 'youngman', p: [27.3, 0, 6.4], act: 'slump', expr: 'shock', sweat: true, gaze: 'cam'});
      break;
  }
  autoGaze(P, Mt);
  const clock = (s.name === 'morning') ? 9.0 : 2.0;
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock, nStoryCars: K.length};
}
