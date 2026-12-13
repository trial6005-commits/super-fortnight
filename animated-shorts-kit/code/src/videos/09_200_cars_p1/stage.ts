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
    case 'hook': P.push({who: 'youngman', p: [27.3, 0, 6.4], act: 'present', expr: 'smug', gaze: 'cam'}); P.push({who: 'shopper2', p: [29.0, 0, 6.4], act: 'idle', expr: 'surprised'}); break;
    case 'suit': P.push({who: 'youngman', p: [27.5, 0, 6.4], act: 'proud', expr: 'smirk', gaze: 'cam'}); break;
    case 'pitch': P.push({who: 'youngman', p: [27.3, 0, 6.4], act: 'talk', expr: 'smug', talk: true}); P.push({who: 'rancher', p: [28.9, 0, 6.4], act: 'think', expr: 'happy'}); break;
    case 'deal': P.push({who: 'youngman', p: [27.3, 0, 6.4], act: 'cheer', expr: 'grin', gaze: 'cam'}); P.push({who: 'rancher', p: [28.9, 0, 6.4], act: 'present', expr: 'happy'}); break;
    case 'cliff': P.push({who: 'banker', p: [27.3, 0, 6.4], act: 'point', expr: 'rage'}); P.push({who: 'rancher', p: [29.0, 0, 6.4], act: 'shrug', expr: 'shock'}); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 10 + f / 30 / 60, nStoryCars: K.length};
}
