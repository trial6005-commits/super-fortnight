// Staging for 03_bulletproof_vest: Casimir Zeglen's Silk Bulletproof Vest Demo (1897)
// Cast:
//   preacher = Father Casimir Zeglen (inventor & priest)
//   cop      = Police Officer (fires the live revolver!)
//   banker   = Skeptic Officer #1 / Mayor
//   rancher  = Skeptic #2 (laughs "هذا هبل!")
//   man      = Crowd witness #1
//   youngwoman = Crowd witness #2
import {TOTAL, shotAt, sm01, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type GunProp = {p: V3; ry?: number; flash?: number; smoke?: number};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  gun?: GunProp;
  vest?: {p: V3; scale?: number};
  trials?: V3;
  silkNet?: {p: V3; t: number};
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
  let gun: GunProp | undefined;
  let vest: {p: V3; scale?: number} | undefined;
  let trials: V3 | undefined;
  let silkNet: {p: V3; t: number} | undefined;

  // Ambient vintage cars parked clear of our main sidewalk square (x=21..39)
  K.push(
    {p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#7a2f2a'},
    {p: [15.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'},
  );

  switch (s.name) {
    // 1. HOOK (0.0-5.45s, 163f): Priest Zeglen stands boldly opposite Cop with revolver & silk vest!
    case 'hook': {
      P.push({
        who: 'preacher', p: [27.2, 0, 6.4],
        ...seq(lf, [[0, 'proud', 'smirk'], [55, 'present', 'proud'], [115, 'flex', 'grin']]),
        gaze: [29.2, 1.1, 6.4],
      });
      P.push({
        who: 'cop', p: [29.2, 0, 6.4],
        ...seq(lf, [[0, 'idle', 'surprised'], [50, 'point', 'worried']]),
        dir: -1,
        gaze: [27.2, 1.1, 6.4],
      });
      vest = {p: [28.2, 0, 5.75], scale: 0.9};
      gun = {p: [28.65, 1.05, 6.4], ry: Math.PI};
      break;
    }

    // 2. MAYOR (5.45-10.2s, 142f): Zeglen shocked outside city/bank building as crowd reacts.
    case 'mayor': {
      P.push({
        who: 'preacher', p: [27.2, 0, 6.4],
        ...seq(lf, [[0, 'idle', 'shock'], [45, 'shrug', 'worried'], [95, 'think', 'sad']]),
        sweat: true,
        gaze: 'cam',
      });
      P.push({
        who: 'banker', p: [28.6, 0, 5.9],
        ...seq(lf, [[0, 'slump', 'sad']]),
      });
      P.push({who: 'man', p: [25.9, 0, 6.1], act: 'idle', expr: 'worried'});
      break;
    }

    // 3. TRIALS (10.2-15.8s, 168f): Zeglen tests iron, cotton, and wool on the table — all fail!
    case 'trials': {
      P.push({
        who: 'preacher', p: [11.8, 0, 6.3],
        ...seq(lf, [[0, 'think', 'neutral'], [55, 'shrug', 'worried'], [110, 'slump', 'sad']]),
        sweat: lf > 100,
        gaze: [13.0, 0.9, 6.3],
      });
      trials = [13.0, 0, 6.3];
      break;
    }

    // 4. SILK (15.8-18.4s, 78f): Eureka lightbulb! Zeglen discovers silk!
    case 'silk': {
      P.push({
        who: 'preacher', p: [11.8, 0, 6.3],
        ...seq(lf, [[0, 'eureka', 'surprised'], [35, 'cheer', 'grin']]),
        gaze: 'cam',
      });
      vest = {p: [12.7, 0, 6.2], scale: 0.95};
      things.bulb = {p: [11.8, 2.25, 6.3], k: Math.min(1, lf / 12)};
      break;
    }

    // 5. POLICE (18.4-22.2s, 114f): Zeglen walks happily to the police & skeptics with his vest.
    case 'police': {
      P.push({
        who: 'preacher', p: [lerp(25.8, 27.0, lf / 45), 0, 6.4],
        ...seq(lf, [[0, 'walk', 'happy'], [45, 'present', 'proud']]),
      });
      P.push({who: 'cop', p: [28.5, 0, 6.2], act: 'idle', expr: 'neutral'});
      P.push({who: 'banker', p: [29.6, 0, 6.5], act: 'cross', expr: 'smug'});
      P.push({who: 'rancher', p: [30.6, 0, 5.9], act: 'idle', expr: 'smirk'});
      vest = {p: [27.7, 0, 5.8], scale: 0.9};
      break;
    }

    // 6. LAUGH (22.2-29.8s, 228f): Skeptic #1 & #2 laugh at silk; nobody trusts it.
    case 'laugh': {
      P.push({
        who: 'preacher', p: [27.0, 0, 6.4],
        ...seq(lf, [[0, 'present', 'happy'], [80, 'shrug', 'worried'], [160, 'slump', 'sad']]),
        expr: lf < 80 ? 'neutral' : 'sad',
      });
      P.push({
        who: 'banker', p: [28.6, 0, 6.3],
        ...seq(lf, [[0, 'point', 'grin'], [85, 'cross', 'smug']]),
      });
      P.push({
        who: 'rancher', p: [29.9, 0, 6.0],
        ...seq(lf, [[0, 'idle', 'smirk'], [80, 'point', 'grin'], [155, 'shrug', 'smug']]),
      });
      P.push({who: 'cop', p: [31.0, 0, 6.4], act: 'cross', expr: 'worried'});
      break;
    }

    // 7. STAND (29.8-36.8s, 210f): Golden hour — Zeglen stands in the square and tells the cop: "Shoot my chest!"
    case 'stand': {
      P.push({
        who: 'preacher', p: [27.2, 0, 6.4],
        ...seq(lf, [[0, 'proud', 'proud'], [95, 'present', 'proud'], [145, 'flex', 'proud']]),
        expr: 'proud',
        gaze: [29.5, 1.1, 6.4],
      });
      P.push({
        who: 'cop', p: [29.5, 0, 6.4],
        ...seq(lf, [[0, 'idle', 'surprised'], [120, 'think', 'worried']]),
        dir: -1,
        gaze: [27.2, 1.1, 6.4],
      });
      P.push({who: 'banker', p: [28.4, 0, 5.5], act: 'idle', expr: 'surprised'});
      P.push({who: 'rancher', p: [30.6, 0, 5.6], act: 'idle', expr: 'shock'});
      break;
    }

    // 8. SHOT (36.8-42.8s, 180f): Cop hesitates, aims, BOOM! Muzzle flash & smoke cloud!
    case 'shot': {
      const boomF = 92; // ~3.05s into shot ("بوم!")
      const afterBoom = lf >= boomF;
      const smokeK = afterBoom ? Math.min(1, (lf - boomF) / 45) : 0;
      const flashK = afterBoom && lf < boomF + 8 ? 1 - (lf - boomF) / 8 : 0;
      P.push({
        who: 'preacher', p: [27.2, 0, 6.4],
        ...seq(lf, [[0, 'proud', 'proud'], [boomF, 'idle', 'surprised']]),
        gaze: [29.5, 1.1, 6.4],
      });
      P.push({
        who: 'cop', p: [29.5, 0, 6.4],
        ...seq(lf, [[0, 'think', 'worried'], [40, 'point', 'angry'], [boomF + 12, 'idle', 'shock']]),
        dir: -1,
        gaze: [27.2, 1.1, 6.4],
      });
      gun = {p: [28.95, 1.1, 6.4], ry: Math.PI, flash: flashK, smoke: smokeK};
      break;
    }

    // 9. ALIVE (42.8-46.2s, 102f): Zeglen didn't fall — not a drop of blood!
    case 'alive': {
      P.push({
        who: 'preacher', p: [27.2, 0, 6.4],
        ...seq(lf, [[0, 'proud', 'smirk'], [45, 'cheer', 'grin']]),
        gaze: 'cam',
      });
      P.push({who: 'cop', p: [29.5, 0, 6.4], act: 'idle', expr: 'shock'});
      break;
    }

    // 10. SECRET (46.2-51.8s, 168f): 3D Silk-Net diagram shows woven silk stopping the bullet!
    case 'secret': {
      P.push({
        who: 'preacher', p: [27.0, 0, 6.4],
        ...seq(lf, [[0, 'talk', 'proud'], [80, 'present', 'happy']]),
        talk: true,
        gaze: 'cam',
      });
      silkNet = {p: [28.05, 0, 6.25], t: Math.min(1, lf / 110)};
      break;
    }

    // 11. ENDING (51.8-58.6s, 204f): Skeptics left speechless; Zeglen stands proud with his vest!
    case 'ending': {
      P.push({
        who: 'preacher', p: [27.2, 0, 6.4],
        ...seq(lf, [[0, 'proud', 'grin'], [100, 'cheer', 'proud']]),
        gaze: 'cam',
      });
      P.push({who: 'banker', p: [28.6, 0, 6.0], act: 'idle', expr: 'shock'});
      P.push({who: 'rancher', p: [29.8, 0, 6.1], act: 'shrug', expr: 'shock'});
      P.push({who: 'cop', p: [30.8, 0, 6.4], act: 'idle', expr: 'surprised'});
      vest = {p: [27.95, 0, 5.75], scale: 0.95};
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
    gun,
    vest,
    trials,
    silkNet,
    clock: 10 + f / 30 / 60,
    nStoryCars: K.length,
  };
}
