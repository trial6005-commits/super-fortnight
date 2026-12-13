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
  // black car present in street shots - parked off-axis so it doesn't block close-ups
  if (s.name === 'freeze' || s.name === 'inside') {
    K.push({p: [34.5, 0, 10.2], ry: Math.PI, col: '#14141a'});
  }
  switch (s.name) {
    case 'freeze':
      P.push({who: 'youngman', p: [27.0, 0, 6.4], act: 'slump', expr: 'shock', sweat: true, gaze: 'cam'});
      break;
    case 'inside':
      P.push({who: 'youngman', p: [26.2, 0, 7.8], act: 'think', expr: 'shock', sweat: true}); // near car
      break;
    case 'runhome':
      P.push({who: 'youngman', p: [29.0 - Math.min(1.5,(t-20.5)*0.25), 0, 6.4], act: 'walk', expr: 'shock', sweat: true});
      break;
    case 'hiding':
      P.push({who: 'youngman', p: [27.5, 0, 6.4], act: 'slump', expr: 'sad', sweat: true, gaze: 'cam'});
      break;
    case 'knock':
      P.push({who: 'youngman', p: [27.5, 0, 6.4], act: 'shrug', expr: 'shock', sweat: true, gaze: 'cam'});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 3.0, nStoryCars: K.length};
}
