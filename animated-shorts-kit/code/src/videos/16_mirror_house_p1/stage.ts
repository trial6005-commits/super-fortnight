// 16_mirror_house p1: Salma alone in the salon, then her reflection in the big mirror.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; props?: Record<string, [number, number, number]>};

// mirror plane x = -2.9, big mirror centre z = 9.6 — Salma stands ~1.2 m off the glass, facing it (−x)
const SA: [number, number, number] = [-1.55, 0, 9.6];
const MIRROR: [number, number, number] = [-2.9, 1.55, 9.6];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {}, props: Record<string, [number, number, number]> = {};
  switch (s.name) {
    case 'hook':      // she stands still in the dark, every mirror draped
      P.push({who: 'youngwoman', p: SA, act: 'idle', expr: 'worried', gaze: 'cam'});
      break;
    case 'return':    // she walks in through the door toward the mirror wall
      P.push({who: 'youngwoman', p: [-1.0, 0, 13.2 - Math.min(2.6, lf * 0.04)], ...seq(lf, [[0, 'walk', 'worried']]), gaze: MIRROR});
      break;
    case 'dust':      // wide: dust, darkness, the black curtains
      P.push({who: 'youngwoman', p: [-1.2, 0, 11.0], act: 'idle', expr: 'tired', gaze: MIRROR});
      break;
    case 'scoff':     // she tells herself it was only grandma
      P.push({who: 'youngwoman', p: SA, ...seq(lf, [[0, 'talk', 'smirk'], [64, 'cross', 'smirk']]), gaze: MIRROR});
      break;
    case 'unveil':    // she pulls the curtain aside
      P.push({who: 'youngwoman', p: SA, ...seq(lf, [[0, 'pull', 'worried'], [70, 'idle', 'worried']]), gaze: MIRROR});
      break;
    case 'lag':       // the reflection arrives a beat late
      P.push({who: 'youngwoman', p: SA, act: 'idle', expr: 'neutral', gaze: MIRROR});
      break;
    case 'smile':     // she smiles; the reflection does not
      P.push({who: 'youngwoman', p: SA, ...seq(lf, [[0, 'idle', 'happy'], [44, 'idle', 'fake']]), gaze: MIRROR});
      break;
    case 'turn':      // she turns; the reflection turns first
      P.push({who: 'youngwoman', p: SA, ...seq(lf, [[0, 'lookSide', 'worried'], [34, 'idle', 'surprised']]), gaze: MIRROR});
      break;
    case 'voice':     // grandma's voice behind the glass: do not turn
      P.push({who: 'youngwoman', p: SA, act: 'idle', expr: 'shock', sweat: true, gaze: MIRROR});
      break;
  }
  autoGaze(P, Mt);
  const MZ: [number, number, number] = [-2.78, 1.55, 9.6];
  props['mirror:e'] = MZ;
  props['mirror:girl'] = [-2.895, 1.55, 9.6];
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, props, clock: 3 + (f / 30) / 3600, nStoryCars: K.length};
}
