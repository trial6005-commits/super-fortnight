// Staging for 02_eiffel_scam: "النصاب اللي باع برج إيفل" (Victor Lustig, Paris 1925)
// Cast:
//   banker   = Victor Lustig (con artist posing as Ministry official)
//   shopper2 = André Poisson (eager scrap-metal millionaire)
//   woman    = Madame Poisson (his suspicious wife)
//   rancher  = Scrap Dealer #1 (doubts & leaves)
//   man      = Scrap Dealer #2 (laughs "هادا هبل!" & leaves)
//   magee    = Scrap Dealer #3 (background dealer at hotel)
//   preacher = Scrap Dealer #4 (background dealer at hotel)
//   oldman   = Second buyer 6 months later (calls the police)
//   cop      = Paris Policeman (finale)
import {TOTAL, shotAt, sm01, type V3} from '../../engine/core/clock';
import {autoGaze, carOn} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type CashProp = {p: V3; open?: boolean};
export type ParisPaperProp = {p: V3; variant: 'danger' | 'calm'; t: number};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  cash?: CashProp;
  miniTower?: V3;
  parisPaper?: ParisPaperProp;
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
  let cash: CashProp | undefined;
  let miniTower: V3 | undefined;
  let parisPaper: ParisPaperProp | undefined;

  // Ambient period cars parked safely away from our main hotel/cafe/bank sidewalk action
  K.push(
    {p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [15.75, 0, 9.45], ry: Math.PI, col: '#7a2f2a'},
    {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'},
  );

  switch (s.name) {
    // 1. HOOK (0.0-5.0s, 150f): Lustig asks Poisson for a bribe in front of HOTEL LEE; cash case + mini Eiffel Tower between them!
    case 'hook': {
      P.push({
        who: 'banker', p: [37.7, 0, 6.4],
        ...seq(lf, [[0, 'talk', 'smug'], [45, 'present', 'wink'], [95, 'proud', 'smirk']]),
        talk: lf > 10 && lf < 120,
      });
      P.push({
        who: 'shopper2', p: [39.3, 0, 6.4],
        ...seq(lf, [[0, 'think', 'worried'], [70, 'eureka', 'surprised'], [105, 'cheer', 'grin']]),
      });
      cash = {p: [38.5, 0, 6.8], open: true};
      miniTower = [38.5, 0, 5.7];
      break;
    }

    // 2. NEWS (5.0-9.0s, 120f): Outside the news office, Lustig reads the Paris newspaper (held to his side!) & gets the scam idea!
    case 'news': {
      P.push({
        who: 'banker', p: [11.9, 0, 6.3],
        ...seq(lf, [[0, 'think', 'neutral'], [50, 'eureka', 'surprised'], [78, 'proud', 'smirk']]),
        gaze: lf > 75 ? 'cam' : [11.15, 1.0, 6.4],
      });
      parisPaper = {p: [11.15, 1.0, 6.4], variant: 'danger', t: Math.min(1, lf / 14)};
      if (lf > 48) {
        things.bulb = {p: [11.9, 2.25, 6.3], k: Math.min(1, (lf - 48) / 14)};
      }
      break;
    }

    // 3. PREP (9.0-14.5s, 165f): Lustig's rented luxury black sedan pulls up beside HOTEL LEE where 5 dealers wait.
    case 'prep': {
      const limo = carOn([[0, 48.0, 9.45], [55, 43.2, 9.45]], lf, '#1f2028', Math.PI, '#241726');
      K.push(limo);
      P.push({
        who: 'banker', p: [lerp(35.6, 36.8, (lf - 20) / 50), 0, 6.3],
        ...seq(lf, [[0, 'idle', 'proud'], [20, 'walk', 'proud'], [70, 'present', 'smug']]),
      });
      // Five scrap metal dealers gathered in a clean crescent outside HOTEL LEE
      P.push({who: 'rancher', p: [38.1, 0, 5.8], act: 'idle', expr: 'neutral'});
      P.push({who: 'shopper2', p: [39.1, 0, 6.3], act: 'idle', expr: 'happy'});
      P.push({who: 'man', p: [40.1, 0, 5.8], act: 'idle', expr: 'smirk'});
      P.push({who: 'magee', p: [41.1, 0, 6.3], act: 'idle', expr: 'neutral'});
      P.push({who: 'preacher', p: [42.0, 0, 5.8], act: 'idle', expr: 'neutral'});
      break;
    }

    // 4. PITCH (14.5-21.0s, 195f): Lustig whispers the secret government demolition pitch to the dealers.
    case 'pitch': {
      K.push({p: [43.2, 0, 9.45], ry: Math.PI, col: '#1f2028'});
      P.push({
        who: 'banker', p: [36.8, 0, 6.3],
        ...seq(lf, [[0, 'talk', 'smug'], [65, 'present', 'proud'], [130, 'wink', 'smirk']]),
        talk: true,
      });
      P.push({who: 'rancher', p: [38.1, 0, 5.8], ...seq(lf, [[0, 'idle', 'neutral'], [80, 'think', 'worried']])});
      P.push({who: 'shopper2', p: [39.1, 0, 6.3], ...seq(lf, [[0, 'idle', 'surprised'], [95, 'bounce', 'happy']])});
      P.push({who: 'man', p: [40.1, 0, 5.8], ...seq(lf, [[0, 'idle', 'neutral'], [90, 'cross', 'smug']])});
      P.push({who: 'magee', p: [41.1, 0, 6.3], act: 'idle', expr: 'worried'});
      break;
    }

    // 5. RULE OF 3 (27.3-35.4s, 243f): Dealer 1 doubts & leaves, Dealer 2 laughs & leaves, only Poisson stays!
    case 'rule3': {
      const rWalk = lerp(36.3, 34.4, (lf - 15) / 60);
      const mWalk = lerp(40.1, 41.8, (lf - 75) / 70);
      P.push({
        who: 'banker', p: [37.5, 0, 6.3],
        ...seq(lf, [[0, 'talk', 'neutral'], [65, 'shrug', 'worried'], [155, 'present', 'smirk']]),
      });
      P.push({
        who: 'rancher', p: [rWalk, 0, 5.7],
        ...seq(lf, [[0, 'shrug', 'worried'], [15, 'walk', 'angry']]),
        dir: -1,
      });
      P.push({
        who: 'man', p: [mWalk, 0, 5.8],
        ...seq(lf, [[0, 'cross', 'smug'], [50, 'point', 'grin'], [75, 'walk', 'grin']]),
        dir: 1,
      });
      P.push({
        who: 'shopper2', p: [39.1, 0, 6.4],
        ...seq(lf, [[0, 'idle', 'happy'], [150, 'proud', 'grin']]),
        gaze: lf > 155 ? 'cam' : [37.5, 1.1, 6.3],
      });
      break;
    }

    // 6. WIFE (25.5-31.0s, 165f): Outside CAFE, Poisson boasts, wife warns him it's a scam!
    case 'wife': {
      P.push({
        who: 'shopper2', p: [30.8, 0, 6.4],
        ...seq(lf, [[0, 'proud', 'grin'], [65, 'idle', 'surprised'], [115, 'slump', 'worried']]),
        sweat: lf > 115,
      });
      P.push({
        who: 'woman', p: [32.2, 0, 6.4],
        ...seq(lf, [[0, 'cross', 'worried'], [50, 'point', 'angry'], [110, 'talk', 'angry']]),
        talk: lf > 50,
      });
      break;
    }

    // 7. DOUBT (31.0-33.5s, 75f): Poisson hesitates and starts backing out.
    case 'doubt': {
      P.push({
        who: 'shopper2', p: [lerp(30.8, 30.2, lf / 70), 0, 6.4],
        ...seq(lf, [[0, 'tired', 'worried'], [30, 'slump', 'sad']]),
        sweat: true,
        gaze: 'cam',
      });
      P.push({who: 'woman', p: [32.2, 0, 6.4], act: 'cross', expr: 'angry'});
      break;
    }

    // 8. BRIBE (33.5-40.5s, 210f): Golden hour outside HOTEL LEE — Lustig leans in & whispers the 70k bribe!
    case 'bribe': {
      P.push({
        who: 'banker', p: [lerp(37.2, 37.9, lf / 55), 0, 6.4],
        ...seq(lf, [[0, 'walk', 'smirk'], [55, 'talk', 'smug'], [135, 'wink', 'smug']]),
        talk: lf > 55 && lf < 185,
      });
      P.push({
        who: 'shopper2', p: [39.2, 0, 6.4],
        ...seq(lf, [[0, 'slump', 'worried'], [95, 'idle', 'surprised'], [165, 'think', 'neutral']]),
      });
      break;
    }

    // 9. GENIUS (40.5-46.0s, 165f): Poisson relaxes! Lightbulb pops — "A real corrupt official!"
    case 'genius': {
      P.push({
        who: 'banker', p: [37.9, 0, 6.4],
        ...seq(lf, [[0, 'idle', 'smug'], [80, 'proud', 'smirk']]),
      });
      P.push({
        who: 'shopper2', p: [39.2, 0, 6.4],
        ...seq(lf, [[0, 'think', 'surprised'], [35, 'eureka', 'happy'], [80, 'cheer', 'grin'], [125, 'proud', 'grin']]),
        gaze: lf > 75 ? 'cam' : [37.9, 1.1, 6.4],
      });
      if (lf > 32 && lf < 110) {
        things.bulb = {p: [39.2, 2.25, 6.4], k: Math.min(1, (lf - 32) / 12)};
      }
      break;
    }

    // 10. PAYOFF (46.0-49.5s, 105f): Outside FIRST NATIONAL BANK, Poisson hands over 250k + 70k cash!
    case 'payoff': {
      P.push({
        who: 'shopper2', p: [21.9, 0, 6.3],
        ...seq(lf, [[0, 'present', 'grin'], [55, 'wave', 'happy']]),
      });
      P.push({
        who: 'banker', p: [23.6, 0, 6.3],
        ...seq(lf, [[0, 'proud', 'smug'], [50, 'cheer', 'grin']]),
      });
      cash = {p: [22.75, 0, 6.6], open: true};
      break;
    }

    // 11. ESCAPE (49.5-52.5s, 90f): Lustig in Vienna reading Paris newspapers (held to his side!) with a giant smug grin.
    case 'escape': {
      P.push({
        who: 'banker', p: [31.7, 0, 6.3],
        ...seq(lf, [[0, 'idle', 'smug'], [40, 'proud', 'grin']]),
        gaze: 'cam',
      });
      parisPaper = {p: [30.95, 1.0, 6.4], variant: 'calm', t: Math.min(1, lf / 14)};
      cash = {p: [32.45, 0, 6.4], open: false};
      break;
    }

    // 12. SHAME (52.5-55.0s, 75f): Poisson alone outside the bank, slumped in humiliation.
    case 'shame': {
      P.push({
        who: 'shopper2', p: [22.6, 0, 6.3],
        ...seq(lf, [[0, 'slump', 'sad'], [35, 'tired', 'sad']]),
        sweat: true,
        gaze: 'cam',
      });
      break;
    }

    // 13. ENDING (78.2-84.3s, 183f): 6 months later, Lustig tries again — new buyer calls the police!
    case 'ending': {
      const copX = lerp(42.0, 39.8, (lf - 60) / 60);
      P.push({
        who: 'banker', p: [37.4, 0, 6.4],
        ...seq(lf, [[0, 'present', 'smug'], [90, 'idle', 'surprised'], [115, 'shrug', 'shock']]),
        sweat: lf > 110,
        gaze: lf > 95 ? [copX, 1.1, 6.4] : [38.8, 1.1, 6.4],
      });
      P.push({
        who: 'oldman', p: [38.7, 0, 5.6],
        ...seq(lf, [[0, 'think', 'worried'], [60, 'point', 'angry']]),
      });
      P.push({
        who: 'cop', p: [copX, 0, 6.5],
        ...seq(lf, [[0, 'idle', 'angry'], [60, 'walk', 'angry'], [120, 'point', 'rage']]),
        dir: -1,
      });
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
    miniTower,
    parisPaper,
    clock: 10 + f / 30 / 60,
    nStoryCars: K.length,
  };
}
