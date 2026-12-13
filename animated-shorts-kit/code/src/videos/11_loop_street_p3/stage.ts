// Part 3: Inside store -> Cashier points to wall clock -> Karim sprints out back delivery door -> Golden dawn -> Phone STILL says 02:00!
import {TOTAL, shotAt, sm01, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; phone?: V3; clock: number; nStoryCars: number};

const lerp = (a: number, b: number, t: number) => a + (b - a) * sm01(t);

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};
  let phone: V3 | undefined;

  K.push({p: [14.4, 0, 9.45], ry: Math.PI, col: '#d8261e'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'});

  switch (s.name) {
    // 1. STARE (0.0-5.5s): Karim frozen in shock inside the store
    case 'stare': {
      P.push({who: 'youngman', p: [0.0, 0, 2.5], act: 'slump', expr: 'shock', sweat: true, gaze: 'cam'});
      break;
    }

    // 2. ASK (5.5-10.5s): Karim frantically asks the cashier how he is inside & outside at once
    case 'ask': {
      P.push({who: 'youngman', p: [0.3, 0, 1.7], ...seq(lf, [[0, 'shrug', 'shock'], [70, 'talk', 'worried']]), talk: true, sweat: true});
      P.push({who: 'goldman', p: [-1.1, 0, 1.2], act: 'idle', expr: 'neutral'});
      break;
    }

    // 3. CLOCK (10.5-16.5s): Cashier gestures toward the wall clock ("Time rules this street...")
    case 'clock': {
      P.push({who: 'goldman', p: [-1.1, 0, 1.2], ...seq(lf, [[0, 'point', 'angry'], [90, 'talk', 'smug']]), pointUp: true, talk: true, gaze: 'cam'});
      P.push({who: 'youngman', p: [0.3, 0, 1.7], act: 'slump', expr: 'shock', sweat: true});
      break;
    }

    // 4. BACKDOOR (16.5-21.5s): Karim sprints straight down the open center grocery aisle toward the back delivery door!
    case 'backdoor': {
      P.push({who: 'youngman', p: [0.0, 0, lerp(0.5, -10.5, lf / 135)], act: 'walk', expr: 'worried', pace: 2.2, sweat: true});
      break;
    }

    // 5. DAWN (21.5-25.5s): Outside in warm golden sunrise — fog clears, Karim cheers in relief!
    case 'dawn': {
      P.push({who: 'youngman', p: [lerp(6.5, 8.5, lf / 90), 0, 6.2], ...seq(lf, [[0, 'walk', 'happy'], [60, 'cheer', 'grin']]), gaze: 'cam'});
      break;
    }

    // 6. PHONE (25.5-30.5s): Final chilling twist — Karim checks his glowing phone: STILL 02:00 AM!
    case 'phone': {
      P.push({who: 'youngman', p: [8.5, 0, 6.2], ...seq(lf, [[0, 'think', 'surprised'], [45, 'slump', 'shock']]), sweat: true, gaze: [9.15, 1.0, 6.3]});
      phone = [9.15, 1.05, 6.3];
      break;
    }
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, phone, clock: 2.0, nStoryCars: K.length};
}
