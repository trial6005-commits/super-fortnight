// Staging for 05_iron_mike_p2: Michael Malloy ("الراجل اللي ما بغاش يموت" — Part 2)
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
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
  cash?: V3;
  gas?: V3;
  clock: number;
  nStoryCars: number;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  const things: Things = {};
  let cash: V3 | undefined;
  let gas: V3 | undefined;

  K.push(
    {p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#7a2f2a'},
    {p: [15.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'},
  );

  switch (s.name) {
    // 1. HOOK (0.0-4.7s, 141f): Yellow taxi speeds past, but Mike is still alive!
    case 'hook': {
      const taxi = carOn([[0, 36.0, 11.7], [80, 22.0, 11.7]], lf, '#e5b832', Math.PI, '#241726');
      K.push(taxi);
      P.push({
        who: 'oldman', p: [27.4, 0, 6.4],
        ...seq(lf, [[0, 'shrug', 'surprised'], [60, 'proud', 'grin']]),
        gaze: 'cam',
      });
      break;
    }

    // 2. HOSP (4.7-9.0s, 129f): Nurse tends to injured Mike, who is still alive!
    case 'hosp': {
      P.push({
        who: 'oldman', p: [27.2, 0, 6.4],
        ...seq(lf, [[0, 'tired', 'sad'], [65, 'idle', 'happy']]),
        sweat: true,
      });
      P.push({
        who: 'nurse', p: [28.7, 0, 6.4],
        ...seq(lf, [[0, 'talk', 'worried'], [60, 'present', 'happy']]),
      });
      break;
    }

    // 3. GAS (9.0-18.8s, 294f): Gang panics, tracks him down, and uses gas
    case 'gas': {
      P.push({
        who: 'banker', p: [27.4, 0, 6.3],
        ...seq(lf, [[0, 'shrug', 'worried'], [90, 'talk', 'angry'], [190, 'smirk' as any, 'smug']]),
        act: lf < 90 ? 'shrug' : lf < 190 ? 'talk' : 'idle',
        expr: lf < 90 ? 'worried' : lf < 190 ? 'angry' : 'smug',
      });
      P.push({who: 'rancher', p: [28.7, 0, 6.1], act: 'idle', expr: 'worried'});
      P.push({who: 'man', p: [29.8, 0, 6.3], act: 'cross', expr: 'smug'});
      gas = [28.0, 0, 5.7];
      break;
    }

    // 4. CASH (18.8-24.0s, 156f): Gang celebrates with the $3,500 insurance cash
    case 'cash': {
      P.push({who: 'banker', p: [27.3, 0, 6.3], act: 'cheer', expr: 'grin', gaze: 'cam'});
      P.push({who: 'rancher', p: [28.7, 0, 6.2], act: 'bounce', expr: 'grin'});
      P.push({who: 'man', p: [29.8, 0, 6.3], act: 'proud', expr: 'smug'});
      cash = [28.0, 0, 6.6];
      break;
    }

    // 5. RUMOR (24.0-29.8s, 174f): Neighbors gossip; rumor reaches the police!
    case 'rumor': {
      P.push({who: 'youngwoman', p: [27.2, 0, 6.3], act: 'talk', expr: 'surprised', talk: true});
      P.push({who: 'woman', p: [28.5, 0, 6.2], act: 'idle', expr: 'shock'});
      P.push({who: 'cop', p: [30.1, 0, 6.4], act: 'think', expr: 'angry', dir: -1});
      break;
    }

    // 6. PROBE (29.8-35.0s, 156f): Police investigate and find poison, injuries, and gas
    case 'probe': {
      P.push({who: 'cop', p: [27.6, 0, 6.4], act: 'point', expr: 'angry', gaze: 'cam'});
      P.push({who: 'banker', p: [29.2, 0, 6.3], act: 'slump', expr: 'shock', sweat: true});
      break;
    }

    // 7. ENDING (35.0-43.05s, 241f): Gang arrested and pays the ultimate price for $3,500 greed
    case 'ending': {
      P.push({who: 'cop', p: [27.2, 0, 6.4], act: 'point', expr: 'rage'});
      P.push({who: 'banker', p: [28.6, 0, 6.2], act: 'slump', expr: 'sad', sweat: true});
      P.push({who: 'rancher', p: [29.7, 0, 6.1], act: 'tired', expr: 'sad', sweat: true});
      P.push({who: 'man', p: [30.7, 0, 6.3], act: 'slump', expr: 'shock', sweat: true});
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
    cash,
    gas,
    clock: 11 + f / 30 / 60,
    nStoryCars: K.length,
  };
}
