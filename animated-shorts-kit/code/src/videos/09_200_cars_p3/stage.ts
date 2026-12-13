import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};
  K.push({p: [23.0, 0, 9.45], ry: Math.PI, col: '#c8432a'}, {p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [15.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'});
  switch (s.name) {
    case 'hook': P.push({who: 'youngman', p: [27.3, 0, 6.4], act: 'talk', expr: 'smug'}); P.push({who: 'shopper2', p: [29.0, 0, 6.4], act: 'idle', expr: 'smirk', gaze: 'cam'}); break;
    case 'trap': P.push({who: 'cop', p: [27.3, 0, 6.4], act: 'point', expr: 'rage'}); P.push({who: 'youngman', p: [29.0, 0, 6.4], act: 'slump', expr: 'shock', sweat: true}); break;
    case 'court': P.push({who: 'preacher', p: [27.3, 0, 6.4], act: 'talk', expr: 'angry'}); P.push({who: 'youngman', p: [29.0, 0, 6.4], act: 'shrug', expr: 'grin', gaze: 'cam'}); break;
    case 'ending': P.push({who: 'cop', p: [27.3, 0, 6.4], act: 'point', expr: 'rage'}); P.push({who: 'youngman', p: [29.0, 0, 6.4], act: 'slump', expr: 'sad', sweat: true}); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 12 + f / 30 / 60, nStoryCars: K.length};
}
