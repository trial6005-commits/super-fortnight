import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; flowers?: V3; wall?: V3; clip?: V3; env: string};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};
  let flowers: V3 | undefined, wall: V3 | undefined, clip: V3 | undefined, env = 'street';
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#7a2f2a'}, {p: [15.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'});

  switch (s.name) {
    case 'doctors':
      P.push({who: 'nurse', p: [27.0, 0, 6.5], act: 'present', expr: 'neutral'});
      P.push({who: 'banker', p: [28.5, 0, 6.35], act: 'slump', expr: 'worried'});
      P.push({who: 'shopper2', p: [29.7, 0, 6.5], ...seq(lf, [[0, 'present', 'surprised'], [W('doctors', 'التقرير'), 'present', 'proud']])});
      clip = [27.25, 0.92, 6.85]; env = 'hospital';
      break;
    case 'life':
      P.push({who: 'banker', p: [27.6, 0, 6.4], ...seq(lf, [[0, 'present', 'happy'], [90, 'talk', 'proud']]), talk: true, gaze: 'cam'});
      P.push({who: 'woman', p: [29.3, 0, 6.5], act: 'idle', expr: 'happy'});
      env = 'park';
      break;
    case 'peace':
      P.push({who: 'banker', p: [27.5, 0, 6.4], act: 'talk', expr: 'proud', talk: true, gaze: 'cam'});
      P.push({who: 'kid', p: [29.2, 0, 6.55], act: 'bounce', expr: 'happy'});
      P.push({who: 'youngwoman', p: [30.3, 0, 6.45], act: 'present', expr: 'happy'});
      env = 'park';
      break;
    case 'death':
      P.push({who: 'magee', p: [28.1, 0, 6.4], act: 'idle', expr: 'closed', gaze: 'cam'});
      P.push({who: 'woman', p: [29.5, 0, 6.5], act: 'slump', expr: 'sad'});
      flowers = [28.1, 0, 7.05]; env = 'cemetery';
      break;
    case 'finale':
      P.push({who: 'magee', p: [28.0, 0, 6.35], ...seq(lf, [[0, 'idle', 'closed'], [50, 'idle', 'sad']]), gaze: 'cam'});
      wall = [28.0, 0, 5.5]; env = 'wall';
      break;
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, flowers, wall, clip, env, clock: 15 + f / 30 / 3600, nStoryCars: K.length};
}
