import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [15.75, 0, 9.45], ry: Math.PI, col: '#2b2a33'});
  switch (s.name) {
    case 'hook': P.push({who: 'preacher', p: [27.3, 0, 6.4], act: 'idle', expr: 'neutral'}); P.push({who: 'youngman', p: [29.0, 0, 6.4], act: 'think', expr: 'worried'}); break;
    case 'amin': P.push({who: 'youngman', p: [27.5, 0, 6.4], act: 'tired', expr: 'neutral', gaze: 'cam'}); break;
    case 'visitor': P.push({who: 'preacher', p: [27.3, 0, 6.4], act: 'walk', expr: 'neutral'}); P.push({who: 'youngman', p: [29.0, 0, 6.4], act: 'idle', expr: 'worried'}); break;
    case 'days': P.push({who: 'youngman', p: [27.5, 0, 6.4], act: 'think', expr: 'worried', sweat: true, gaze: 'cam'}); break;
    case 'shadow': P.push({who: 'preacher', p: [27.3, 0, 6.4], act: 'idle', expr: 'smirk'}); P.push({who: 'youngman', p: [29.0, 0, 6.4], act: 'shrug', expr: 'shock', sweat: true}); break;
    case 'cliff': P.push({who: 'preacher', p: [27.3, 0, 6.4], act: 'idle', expr: 'angry', gaze: 'cam'}); P.push({who: 'youngman', p: [29.0, 0, 6.4], act: 'slump', expr: 'shock', sweat: true}); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 3 + f / 30 / 60, nStoryCars: K.length};
}
