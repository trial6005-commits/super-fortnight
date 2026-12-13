import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; cash?: V3; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};
  let cash: V3 | undefined;

  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#7a2f2a'}, {p: [15.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'});

  switch (s.name) {
    case 'hook':
      P.push({who: 'rancher', p: [27.2, 0, 6.2], act: 'point', expr: 'rage'});
      P.push({who: 'man', p: [28.5, 0, 6.3], act: 'flex', expr: 'angry'});
      P.push({who: 'youngman', p: [29.8, 0, 6.4], act: 'think', expr: 'smirk', gaze: 'cam'});
      break;
    case 'lie':
      P.push({who: 'youngman', p: [27.5, 0, 6.4], act: 'talk', expr: 'smug', talk: true, gaze: 'cam'});
      P.push({who: 'rancher', p: [29.0, 0, 6.3], act: 'idle', expr: 'neutral'});
      break;
    case 'flee':
      P.push({who: 'youngman', p: [27.5, 0, 6.4], act: 'walk', expr: 'grin', gaze: 'cam'});
      cash = [28.3, 0, 6.5];
      break;
    case 'closed':
      P.push({who: 'rancher', p: [27.3, 0, 6.3], act: 'shrug', expr: 'shock'});
      P.push({who: 'woman', p: [28.7, 0, 6.3], act: 'slump', expr: 'sad'});
      break;
    case 'caught':
      P.push({who: 'cop', p: [27.3, 0, 6.4], act: 'point', expr: 'angry'});
      P.push({who: 'youngman', p: [28.9, 0, 6.4], act: 'slump', expr: 'shock', sweat: true});
      break;
    case 'court':
      P.push({who: 'preacher', p: [27.3, 0, 6.4], act: 'talk', expr: 'angry'});
      P.push({who: 'youngman', p: [28.9, 0, 6.4], act: 'shrug', expr: 'grin', gaze: 'cam'});
      break;
    case 'ending':
      P.push({who: 'cop', p: [27.3, 0, 6.4], act: 'point', expr: 'rage'});
      P.push({who: 'youngman', p: [28.9, 0, 6.4], act: 'slump', expr: 'sad', sweat: true});
      break;
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, cash, clock: 12 + f / 30 / 60, nStoryCars: K.length};
}
