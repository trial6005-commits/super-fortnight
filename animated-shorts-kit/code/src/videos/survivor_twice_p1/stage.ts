import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';

export {TOTAL, shotAt};
const BOOM_T = (WORDS.find((w) => w[0].startsWith('بوووم')) ?? [,'', 0])[2] as number;
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; desk?: V3; cloud?: string; env: string; boomAge: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};
  let desk: V3 | undefined, cloud: string | undefined, env = 'street';
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#7a2f2a'}, {p: [15.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'});

  switch (s.name) {
    case 'hook':
      P.push({who: 'banker', p: [27.8, 0, 6.4], ...seq(lf, [[0, 'present', 'proud'], [70, 'idle', 'shock']]), gaze: 'cam'});
      env = 'ruins'; cloud = 'tall';
      break;
    case 'origin':
      P.push({who: 'banker', p: [27.6, 0, 6.4], act: 'present', expr: 'proud', gaze: 'cam'});
      desk = [27.7, 0, 7.05]; env = 'room';
      break;
    case 'office':
      P.push({who: 'banker', p: [27.5, 0, 6.35], act: 'talk', expr: 'proud', talk: true});
      P.push({who: 'shopper2', p: [29.3, 0, 6.55], act: 'present', expr: 'happy'});
      desk = [28.3, 0, 7.0]; env = 'room';
      break;
    case 'boom':
      P.push({who: 'banker', p: [27.6, 0, 6.4], ...seq(lf, [[0, 'idle', 'surprised'], [W('boom', 'بوووم'), 'shrug', 'shock'], [W('boom', 'تحت'), 'slump', 'shock']]), gaze: 'cam'});
      desk = [27.7, 0, 7.05]; env = 'room'; cloud = 'window';
      break;
    case 'aftermath':
      P.push({who: 'banker', p: [27.4, 0, 6.45], act: 'walk', expr: 'worried'});
      P.push({who: 'man', p: [29.0, 0, 6.55], act: 'slump', expr: 'sad'});
      P.push({who: 'woman', p: [30.15, 0, 6.45], act: 'slump', expr: 'sad'});
      env = 'ruins'; cloud = 'tall';
      break;
    case 'cliff':
      P.push({who: 'banker', p: [27.8, 0, 6.4], act: 'idle', expr: 'shock', gaze: 'cam'});
      env = 'ruins'; cloud = 'tall';
      break;
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, desk, cloud, env, boomAge: f / 30 - BOOM_T, clock: 8.25 + f / 30 / 3600, nStoryCars: K.length};
}
