// Part 1: Karim walks past the SAME Red Car (x=13.4, z=9.45) and Street Clock (10.6, 7.75 stuck at 2:00) three times!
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

  // HERO RED CAR parked right next to the Street Clock (10.6, 7.75)!
  K.push(
    {p: [12.4, 0, 9.45], ry: Math.PI, col: '#d8261e'},
    {p: [2.2, 0, 9.45], ry: Math.PI, col: '#2b3648'},
  );

  switch (s.name) {
    // 1. ENTER (0.0-6.5s, 195f): Karim walks alone into the dark empty street
    case 'enter': {
      P.push({
        who: 'youngman', p: [lerp(6.2, 8.6, lf / 190), 0, 6.2],
        ...seq(lf, [[0, 'walk', 'neutral'], [130, 'walk', 'worried']]),
        dir: 1,
      });
      break;
    }

    // 2. FOG (6.5-11.8s, 159f): Cold fog on the sidewalk, Karim glances around nervously
    case 'fog': {
      P.push({
        who: 'youngman', p: [lerp(7.2, 9.0, lf / 150), 0, 6.2],
        ...seq(lf, [[0, 'tiredWalk', 'worried'], [100, 'lookSide', 'worried']]),
        dir: 1,
      });
      break;
    }

    // 3. CAR 1 (11.8-17.5s, 171f): Walks right past the Street Clock (10.6, 7.75 stuck at 2:00) & Red Car (12.4, 9.45)!
    case 'car1': {
      P.push({
        who: 'youngman', p: [lerp(7.6, 9.5, lf / 165), 0, 6.3],
        ...seq(lf, [[0, 'walk', 'neutral'], [110, 'walk', 'neutral']]),
        dir: 1,
        gaze: lf > 40 && lf < 120 ? [12.4, 1.0, 9.45] : [11.0, 1.1, 6.3],
      });
      break;
    }

    // 4. CAR 2 (17.5-22.5s, 150f): 5 minutes later — finds himself passing the EXACT SAME Red Car & Clock!
    case 'car2': {
      P.push({
        who: 'youngman', p: [lerp(7.6, 9.3, lf / 75), 0, 6.3],
        ...seq(lf, [[0, 'walk', 'neutral'], [75, 'shrug', 'surprised'], [115, 'think', 'worried']]),
        sweat: lf > 75,
        gaze: lf > 70 ? [12.4, 1.0, 9.45] : [11.0, 1.1, 6.3],
      });
      break;
    }

    // 5. CAR 3 (22.5-28.5s, 180f): Walks fast, turns — and sees the SAME Red Car for the 3rd time!
    case 'car3': {
      P.push({
        who: 'youngman', p: [lerp(7.2, 9.4, lf / 90), 0, 6.3],
        ...seq(lf, [[0, 'walk', 'worried'], [90, 'shrug', 'shock'], [135, 'slump', 'shock']]),
        pace: 1.7,
        sweat: true,
        gaze: lf > 85 ? [12.4, 1.0, 9.45] : [11.0, 1.1, 6.3],
      });
      break;
    }

    // 6. LIGHTS (28.5-34.5s, 180f): Streetlights flicker out; heavy footsteps behind him!
    case 'lights': {
      P.push({
        who: 'youngman', p: [9.4, 0, 6.3],
        ...seq(lf, [[0, 'lookSide', 'shock'], [60, 'shrug', 'shock']]),
        sweat: true,
        gaze: [lerp(5.8, 7.6, lf / 170), 1.1, 6.3],
      });
      P.push({
        who: 'preacher', p: [lerp(5.8, 7.6, lf / 170), 0, 6.3],
        act: 'walk', expr: 'angry', pace: 0.85, dir: 1,
      });
      break;
    }

    // 7. CLIFF (34.5-38.55s, 121f): Shadowy pursuer closes in on terrified Karim!
    case 'cliff': {
      P.push({
        who: 'youngman', p: [9.4, 0, 6.3],
        act: 'slump', expr: 'shock', sweat: true,
        gaze: [8.0, 1.1, 6.3],
      });
      P.push({
        who: 'preacher', p: [lerp(7.6, 8.3, lf / 110), 0, 6.3],
        act: 'walk', expr: 'angry', pace: 0.75, dir: 1, gaze: [9.4, 1.1, 6.3],
      });
      break;
    }
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 2.0, nStoryCars: K.length};
}
