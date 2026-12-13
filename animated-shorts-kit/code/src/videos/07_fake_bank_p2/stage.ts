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
      P.push({who: 'banker', p: [27.2, 0, 6.4], act: 'present', expr: 'happy', gaze: 'cam'});
      P.push({who: 'youngman', p: [28.9, 0, 6.4], act: 'proud', expr: 'smug'});
      cash = [28.05, 0, 6.5];
      break;
    case 'pitch':
      P.push({who: 'youngman', p: [27.2, 0, 6.4], act: 'talk', expr: 'smug', talk: true});
      P.push({who: 'banker', p: [28.9, 0, 6.4], act: 'think', expr: 'surprised'});
      cash = [28.05, 0, 6.5];
      break;
    case 'greed':
      P.push({who: 'banker', p: [27.5, 0, 6.4], act: 'cheer', expr: 'grin', gaze: 'cam'});
      cash = [28.4, 0, 6.5];
      break;
    case 'boom':
      P.push({who: 'youngman', p: [27.0, 0, 6.4], act: 'cheer', expr: 'grin', gaze: 'cam'});
      P.push({who: 'rancher', p: [28.4, 0, 6.2], act: 'bounce', expr: 'happy'});
      P.push({who: 'man', p: [29.6, 0, 6.3], act: 'present', expr: 'grin'});
      break;
    case 'crash':
      P.push({who: 'rancher', p: [27.2, 0, 6.2], act: 'point', expr: 'rage'});
      P.push({who: 'man', p: [28.5, 0, 6.3], act: 'flex', expr: 'angry'});
      P.push({who: 'woman', p: [29.7, 0, 6.2], act: 'shrug', expr: 'angry'});
      P.push({who: 'youngman', p: [30.8, 0, 6.4], act: 'slump', expr: 'shock', sweat: true});
      break;
    case 'cliff':
      P.push({who: 'youngman', p: [27.5, 0, 6.4], act: 'shrug', expr: 'shock', sweat: true, gaze: 'cam'});
      break;
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, cash, clock: 11 + f / 30 / 60, nStoryCars: K.length};
}
