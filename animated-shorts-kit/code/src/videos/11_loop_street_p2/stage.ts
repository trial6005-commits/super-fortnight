// Part 2: Karim sprints from the dark street INSIDE the 3D Grocery Store, confronts the unblinking cashier, and sees HIMSELF outside!
import {TOTAL, shotAt, sm01} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const lerp = (a: number, b: number, t: number) => a + (b - a) * sm01(t);

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};

  K.push({p: [14.4, 0, 9.45], ry: Math.PI, col: '#d8261e'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'});

  switch (s.name) {
    // 1. RUN (0.0-5.2s): Karim sprints down the dark sidewalk toward the grocery store while preacher chases!
    case 'run': {
      P.push({who: 'youngman', p: [lerp(8.5, 4.2, lf / 150), 0, 6.2], act: 'walk', expr: 'shock', pace: 2.1, sweat: true, dir: -1});
      P.push({who: 'preacher', p: [lerp(10.8, 6.8, lf / 150), 0, 6.2], act: 'walk', expr: 'angry', pace: 1.4, dir: -1});
      break;
    }

    // 2. STOREFRONT (5.2-9.2s): Karim bursts up to the lit GROCERY entrance (x=0, z=4.12)!
    case 'storefront': {
      P.push({who: 'youngman', p: [lerp(3.2, 0.2, lf / 100), 0, lerp(6.2, 4.7, lf / 100)], act: 'walk', expr: 'worried', pace: 1.9, sweat: true, dir: -1});
      break;
    }

    // 3. INSIDE (9.2-14.5s): Inside the actual 3D Grocery Store! Empty aisles, cashier standing stiff beside counter.
    case 'inside': {
      P.push({who: 'youngman', p: [lerp(0.6, 0.3, lf / 70), 0, lerp(2.8, 1.7, lf / 70)], ...seq(lf, [[0, 'walk', 'worried'], [70, 'idle', 'surprised']]), sweat: true});
      P.push({who: 'goldman', p: [-1.1, 0, 1.2], act: 'idle', expr: 'neutral', gaze: [0.3, 1.1, 1.7]});
      break;
    }

    // 4. PLEA (14.5-19.0s): Karim begs the cashier ("Someone's following me outside!")
    case 'plea': {
      P.push({who: 'youngman', p: [0.3, 0, 1.7], ...seq(lf, [[0, 'talk', 'worried'], [60, 'shrug', 'shock']]), talk: true, sweat: true, gaze: [-1.1, 1.1, 1.2]});
      P.push({who: 'goldman', p: [-1.1, 0, 1.2], act: 'idle', expr: 'neutral', gaze: [0.3, 1.1, 1.7]});
      break;
    }

    // 5. ROBOT (19.0-24.0s): Cashier doesn't move — says coldly "Welcome... it's 2:00."
    case 'robot': {
      P.push({who: 'goldman', p: [-1.1, 0, 1.2], act: 'talk', expr: 'neutral', talk: true, gaze: 'cam'});
      P.push({who: 'youngman', p: [0.3, 0, 1.7], act: 'idle', expr: 'surprised', sweat: true});
      break;
    }

    // 6. REPEAT (24.0-29.0s): Karim pleads again, cashier repeats the exact same dead-eyed line!
    case 'repeat': {
      P.push({who: 'youngman', p: [0.3, 0, 1.7], ...seq(lf, [[0, 'shrug', 'shock'], [75, 'slump', 'shock']]), sweat: true});
      P.push({who: 'goldman', p: [-1.1, 0, 1.2], act: 'talk', expr: 'neutral', talk: true, gaze: [0.3, 1.1, 1.7]});
      break;
    }

    // 7. WINDOW (29.0-32.5s): Karim turns toward the front window to check outside
    case 'window': {
      P.push({who: 'youngman', p: [lerp(0.3, 0.0, lf / 60), 0, lerp(1.7, 2.3, lf / 60)], ...seq(lf, [[0, 'walk', 'worried'], [60, 'idle', 'shock']]), sweat: true, gaze: [0.0, 1.1, 5.5]});
      break;
    }

    // 8. DOPPEL (32.5-37.7s): OUTSIDE in the dark street — Karim's exact DOPPELGANGER stands staring straight back!
    case 'doppel': {
      P.push({who: 'youngman', p: [0.0, 0, 5.8], act: 'idle', expr: 'smirk', gaze: 'cam'});
      break;
    }
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 2.0, nStoryCars: K.length};
}
