// Staging for 04_iron_mike_p1: Michael Malloy ("الراجل اللي ما بغاش يموت" — Part 1)
// Cast:
//   oldman  = Michael Malloy (elderly, unbreakable)
//   banker  = Gang Leader #1 (Tony Marino)
//   rancher = Gang Member #2
//   man     = Gang Member #3
import {TOTAL, shotAt, sm01, type V3} from '../../engine/core/clock';
import {autoGaze, carOn} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  poison?: V3;
  sardines?: V3;
  snow?: V3;
  clock: number;
  nStoryCars: number;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * sm01(t);

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  const things: Things = {};
  let poison: V3 | undefined;
  let sardines: V3 | undefined;
  let snow: V3 | undefined;

  // Ambient vintage cars parked well clear of our main sidewalk square (x = 27..31)
  K.push(
    {p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#7a2f2a'},
    {p: [15.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'},
  );

  switch (s.name) {
    // 1. HOOK (0.0-6.6s, 198f): Old Mike cheerfully raising a hand ("زيدوني كاس!") while gang stares in shock
    case 'hook': {
      P.push({
        who: 'oldman', p: [27.2, 0, 6.4],
        ...seq(lf, [[0, 'cheer', 'grin'], [75, 'proud', 'happy'], [130, 'wave', 'grin']]),
        gaze: 'cam',
      });
      P.push({who: 'banker', p: [29.0, 0, 6.3], act: 'idle', expr: 'shock'});
      P.push({who: 'rancher', p: [30.1, 0, 6.0], act: 'shrug', expr: 'surprised'});
      poison = [28.1, 0, 6.0];
      break;
    }

    // 2. MIKE (6.6-10.7s, 123f): Poor old Mike walking alone on the sidewalk
    case 'mike': {
      P.push({
        who: 'oldman', p: [lerp(26.5, 27.6, lf / 90), 0, 6.4],
        ...seq(lf, [[0, 'tiredWalk', 'sad'], [90, 'tired', 'neutral']]),
        gaze: 'cam',
      });
      break;
    }

    // 3. PLOT (10.7-18.2s, 225f): Three "friends" scheming together outside the cafe
    case 'plot': {
      P.push({
        who: 'banker', p: [27.4, 0, 6.3],
        ...seq(lf, [[0, 'talk', 'smug'], [90, 'present', 'smirk']]),
        talk: true,
      });
      P.push({who: 'rancher', p: [28.6, 0, 6.1], ...seq(lf, [[0, 'idle', 'smirk'], [110, 'bounce', 'grin']])});
      P.push({who: 'man', p: [29.7, 0, 6.3], ...seq(lf, [[0, 'cross', 'smug'], [120, 'talk', 'smirk']])});
      break;
    }

    // 4. TRY 1 (18.2-25.0s, 204f): Poisoned wood alcohol — Mike drinks it & smiles!
    case 'try1': {
      P.push({
        who: 'oldman', p: [27.2, 0, 6.4],
        ...seq(lf, [[0, 'idle', 'happy'], [85, 'cheer', 'grin']]),
        gaze: lf > 85 ? 'cam' : [28.1, 0.9, 6.2],
      });
      P.push({
        who: 'banker', p: [29.2, 0, 6.3],
        ...seq(lf, [[0, 'present', 'smug'], [90, 'idle', 'shock']]),
      });
      poison = [28.1, 0, 6.2];
      break;
    }

    // 5. TRY 2 (25.0-31.3s, 189f): Spoiled poisoned sardines — Mike eats them & asks for more!
    case 'try2': {
      P.push({
        who: 'oldman', p: [27.2, 0, 6.4],
        ...seq(lf, [[0, 'bounce', 'happy'], [85, 'proud', 'grin']]),
        gaze: lf > 85 ? 'cam' : [28.1, 0.9, 6.2],
      });
      P.push({
        who: 'rancher', p: [29.2, 0, 6.3],
        ...seq(lf, [[0, 'present', 'smirk'], [90, 'shrug', 'shock']]),
      });
      sardines = [28.1, 0, 6.2];
      break;
    }

    // 6. TRY 3 (31.3-40.9s, 288f): Winter snowbank — Mike wakes up & walks right back in!
    case 'try3': {
      P.push({
        who: 'oldman', p: [lerp(27.0, 28.0, (lf - 135) / 60), 0, 6.4],
        ...seq(lf, [[0, 'slump', 'sad'], [135, 'walk', 'happy'], [195, 'wave', 'grin']]),
        gaze: lf > 190 ? 'cam' : [29.5, 1.1, 6.3],
      });
      P.push({
        who: 'banker', p: [29.5, 0, 6.3],
        ...seq(lf, [[0, 'cross', 'smug'], [140, 'idle', 'shock']]),
      });
      P.push({
        who: 'man', p: [30.5, 0, 6.1],
        ...seq(lf, [[0, 'idle', 'smirk'], [145, 'shrug', 'shock']]),
      });
      snow = [27.0, 0, 6.0];
      break;
    }

    // 7. TAXI (40.9-47.4s, 195f): Gang loses their minds, hops in a yellow taxi & speeds toward Mike!
    case 'taxi': {
      const taxi = carOn([[0, 42.0, 11.7], [195, 31.5, 11.7]], lf, '#e5b832', Math.PI, '#241726');
      K.push(taxi);
      P.push({
        who: 'oldman', p: [27.2, 0, 7.3],
        ...seq(lf, [[0, 'idle', 'happy'], [110, 'idle', 'surprised']]),
        gaze: [34.0, 1.0, 11.7],
      });
      P.push({
        who: 'banker', p: [29.2, 0, 6.0],
        ...seq(lf, [[0, 'point', 'rage'], [90, 'flex', 'angry']]),
      });
      break;
    }

    // 8. CLIFF (47.4-52.35s, 148f): BOOM! Taxi speeds past — cliffhanger "تسناو الجزء الثاني!"
    case 'cliff': {
      const taxi = carOn([[0, 25.5, 11.7], [60, 18.0, 11.7]], lf, '#e5b832', Math.PI, '#241726');
      K.push(taxi);
      P.push({
        who: 'banker', p: [28.2, 0, 6.4],
        ...seq(lf, [[0, 'idle', 'shock'], [45, 'shrug', 'worried']]),
        gaze: 'cam',
      });
      P.push({who: 'rancher', p: [29.6, 0, 6.2], act: 'idle', expr: 'shock'});
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things,
    poison,
    sardines,
    snow,
    clock: 11 + f / 30 / 60,
    nStoryCars: K.length,
  };
}
