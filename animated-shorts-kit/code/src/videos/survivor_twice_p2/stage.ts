import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';

export {TOTAL, shotAt};
const BOOM_T = (WORDS.find((w) => w[0].startsWith('انفجرت')) ?? [,'', 0, 0])[1] as number;
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; desk?: V3; deskTip?: boolean; cloud?: string; env: string; boomAge: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};
  let desk: V3 | undefined, deskTip = false, cloud: string | undefined, env = 'street';
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#7a2f2a'}, {p: [15.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'});

  switch (s.name) {
    case 'return':
      P.push({who: 'banker', p: [27.6, 0, 6.45], act: 'walk', expr: 'tired', gaze: 'cam'});
      env = 'harbour';
      break;
    case 'boss':
      P.push({who: 'banker', p: [27.4, 0, 6.4], ...seq(lf, [[0, 'present', 'proud'], [W('boss', 'قنبلة'), 'shrug', 'worried']]), talk: true});
      P.push({who: 'magee', p: [29.1, 0, 6.45], act: 'point', expr: 'angry'});
      desk = [28.25, 0, 7.0]; env = 'room';
      break;
    case 'boom2':
      P.push({who: 'banker', p: [27.5, 0, 6.4], ...seq(lf, [[0, 'idle', 'surprised'], [W('boom2', 'انفجرت'), 'slump', 'shock']]), gaze: 'cam'});
      P.push({who: 'magee', p: [29.1, 0, 6.45], ...seq(lf, [[0, 'idle', 'surprised'], [W('boom2', 'انفجرت'), 'slump', 'shock']])});
      desk = [28.25, 0, 7.0]; env = 'room'; cloud = 'window';
      break;
    case 'again':
      P.push({who: 'banker', p: [27.6, 0, 6.4], ...seq(lf, [[0, 'slump', 'worried'], [80, 'idle', 'shock']]), gaze: 'cam'});
      P.push({who: 'magee', p: [29.2, 0, 6.5], act: 'slump', expr: 'shock'});
      desk = [27.9, 0, 7.05]; deskTip = true; env = 'room'; cloud = 'window';
      break;
    case 'cliff':
      P.push({who: 'banker', p: [27.8, 0, 6.4], ...seq(lf, [[0, 'idle', 'shock'], [60, 'present', 'surprised']]), gaze: 'cam'});
      env = 'ruins'; cloud = 'tall';
      break;
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, desk, deskTip, cloud, env, boomAge: f / 30 - BOOM_T, clock: 11 + f / 30 / 3600, nStoryCars: K.length};
}
