import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; cash?: V3; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};
  let cash: V3 | undefined;

  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#7a2f2a'}, {p: [15.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'});

  switch (s.name) {
    case 'hook':
      P.push({who: 'youngman', p: [27.2, 0, 6.4], ...seq(lf, [[0, 'present', 'smug'], [90, 'proud', 'grin']]), gaze: 'cam'});
      P.push({who: 'shopper2', p: [28.9, 0, 6.4], act: 'present', expr: 'happy'});
      cash = [28.05, 0, 6.5];
      break;
    case 'broke':
      P.push({who: 'youngman', p: [27.5, 0, 6.4], ...seq(lf, [[0, 'shrug', 'sad'], [90, 'eureka', 'smirk']]), gaze: 'cam'});
      break;
    case 'setup':
      P.push({who: 'youngman', p: [27.5, 0, 6.4], ...seq(lf, [[0, 'present', 'proud'], [120, 'talk', 'smug']]), talk: true, gaze: 'cam'});
      things.placards = [{p: [28.5, 1.35, 6.0], text: '20% PROFIT!'}];
      break;
    case 'day1':
      P.push({who: 'youngman', p: [27.2, 0, 6.4], act: 'talk', expr: 'smug'});
      P.push({who: 'shopper2', p: [28.8, 0, 6.4], act: 'present', expr: 'happy'});
      cash = [28.0, 0, 6.5];
      break;
    case 'day2':
      P.push({who: 'youngman', p: [27.0, 0, 6.4], act: 'cheer', expr: 'grin', gaze: 'cam'});
      P.push({who: 'rancher', p: [28.4, 0, 6.2], act: 'bounce', expr: 'happy'});
      P.push({who: 'man', p: [29.5, 0, 6.3], act: 'present', expr: 'grin'});
      P.push({who: 'woman', p: [30.6, 0, 6.2], act: 'idle', expr: 'happy'});
      cash = [27.7, 0, 6.6];
      break;
    case 'manager':
      P.push({who: 'banker', p: [27.2, 0, 6.4], act: 'walk', expr: 'angry'});
      P.push({who: 'youngman', p: [29.0, 0, 6.4], act: 'idle', expr: 'smug'});
      break;
    case 'cliff':
      P.push({who: 'banker', p: [27.4, 0, 6.4], act: 'point', expr: 'angry'});
      P.push({who: 'youngman', p: [29.0, 0, 6.4], act: 'idle', expr: 'smirk', gaze: 'cam'});
      break;
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, cash, clock: 10 + f / 30 / 60, nStoryCars: K.length};
}
