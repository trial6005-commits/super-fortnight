// Camera plan for 02_eiffel_scam (v3) — synced to the 84s Moroccan Darija voiceover!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  cash_hook: [[38.5, 0.25, 6.8], 0.45],
  cash_payoff: [[22.75, 0.25, 6.6], 0.45],
};

export const TAKES: Take[] = [
  // 1. HOOK (0.0-6.0s): Start FS on Lustig + Poisson + cash + mini tower, arc onto Lustig on "والغريب أن الرشوة"
  {name: 'hook', why: 'hook: establish Lustig + Poisson outside hotel, push in on the sly bribe smirk', keys: [
    K(R.hook, ['banker', 'shopper2'], 'FS', 14, 7, 42, {push: 1.08, settle: [0.08, 0.5]}),
    K(R.hook + 3.0, 'banker', 'MCU', -16, 4, 38, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.09}),
  ]},

  // 2. NEWS (6.0-11.8s): Lustig reading LE JOURNAL outside the news office -> push in on eureka
  {name: 'news', why: 'newspaper discovery -> push in on Lustig getting the scam idea', keys: [
    K(R.news, 'banker', 'MS', 18, 6, 42, {push: 1.06}),
    K(R.news + 2.5, 'banker', 'MCU', -12, 5, 38, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.1}),
  ]},

  // 3. PREP (11.8-19.2s): Luxury car pulls up -> pull-back & arc to reveal the 5 dealers at HOTEL LEE
  {name: 'prep', why: 'reveal rented car + Lustig greeting the 5 scrap dealers outside hotel', keys: [
    K(R.prep, 'banker', 'FS', -22, 10, 44, {push: 1.05}),
    K(R.prep + 3.4, ['banker', 'rancher', 'shopper2', 'man'], 'FS', 10, 9, 44, {move: 'pullpush', lead: 0.4, dur: 0.9, push: 1.06}),
  ]},

  // 4. PITCH (19.2-27.3s): Lustig pitching the secret deal -> arc across dealers -> tight on Lustig on "ولكن فالسر"
  {name: 'pitch', why: 'secret Eiffel Tower pitch: move from Lustig to listening dealers and back', keys: [
    K(R.pitch, 'banker', 'MS', -16, 5, 40, {push: 1.06}),
    K(R.pitch + 3.0, ['rancher', 'man', 'shopper2'], 'FS', 14, 7, 42, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.05}),
    K(R.pitch + 5.6, 'banker', 'MCU', -14, 4, 38, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.08}),
  ]},

  // 5. RULE OF 3 (27.3-35.4s): Dealers walk off on screen -> arc & push in on Andre Poisson on "بقا غير واحد"
  {name: 'rule3', why: 'rule of three: dealers walk off on screen, camera lands tight on Andre Poisson', keys: [
    K(R.rule3, ['rancher', 'banker', 'shopper2', 'man'], 'FS', 6, 8, 54, {push: 1.04}),
    K(R.rule3 + 5.2, 'shopper2', 'MCU', -16, 4, 38, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.1}),
  ]},

  // 6. WIFE (35.4-42.0s): Poisson proud -> arc to his suspicious wife warning him on "ولكن مراتو حذراتو"
  {name: 'wife', why: 'Poisson boasts outside cafe, camera swings to his wife warning him', keys: [
    K(R.wife, ['shopper2', 'woman'], 'FS', -14, 6, 42, {push: 1.06}),
    K(R.wife + 2.6, 'woman', 'MCU', -10, 4, 38, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.08}),
    K(R.wife + 4.8, ['shopper2', 'woman'], 'MS', -14, 5, 40, {move: 'pullpush', lead: 0.3, dur: 0.75, push: 1.05}),
  ]},

  // 7. DOUBT (42.0-45.2s): Slow tense push-in on Poisson's worried face
  {name: 'doubt', why: 'tense push-in as Poisson considers cancelling the deal', keys: [
    K(R.doubt, 'shopper2', 'MCU', 14, 4, 38, {push: 1.12}),
  ]},

  // 8. BRIBE (45.2-55.0s): Lustig steps close and whispers the 70k franc bribe
  {name: 'bribe', why: 'the smartest move: Lustig leans in to whisper the bribe offer', keys: [
    K(R.bribe, ['banker', 'shopper2'], 'FS', 16, 6, 42, {push: 1.07}),
    K(R.bribe + 4.0, 'banker', 'MCU', -18, 3, 36, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.1}),
  ]},

  // 9. GENIUS (55.0-63.6s): Push in on Poisson relaxing & realizing Lustig must be a real official!
  {name: 'genius', why: 'the turn: Poisson goes from worried to relieved eureka grin', keys: [
    K(R.genius, 'shopper2', 'MS', 18, 5, 40, {push: 1.07}),
    K(R.genius + 3.8, 'shopper2', 'MCU', -14, 4, 36, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.11}),
  ]},

  // 10. PAYOFF (63.6-68.4s): Cash handoff outside the bank -> push in on Lustig on "وزادو 70 ألف كاش"
  {name: 'payoff', why: '250k + 70k cash handoff outside bank -> push in on Lustig', keys: [
    K(R.payoff, ['shopper2', 'banker'], 'FS', -12, 7, 42, {push: 1.08}),
    K(R.payoff + 2.6, 'banker', 'MCU', 16, 4, 38, {move: 'arc', lead: 0.3, dur: 0.75, push: 1.09}),
  ]},

  // 11. ESCAPE (68.4-73.4s): Lustig in Vienna smugly reading newspapers
  {name: 'escape', why: 'Lustig in Vienna checking newspapers, grinning smugly', keys: [
    K(R.escape, 'banker', 'MS', -16, 5, 40, {push: 1.1}),
  ]},

  // 12. SHAME (73.4-78.2s): Poisson slumped in humiliation, unable to tell the police
  {name: 'shame', why: 'Poisson slumped in pure embarrassment', keys: [
    K(R.shame, 'shopper2', 'MCU', 14, 6, 38, {push: 1.1}),
  ]},

  // 13. ENDING (78.2-84.3s): 6 months later, new buyer points & policeman marches in -> punchline on Lustig!
  {name: 'ending', why: 'punchline: 6 months later, new buyer calls the cop on Lustig', keys: [
    K(R.ending, ['banker', 'oldman'], 'FS', -14, 6, 42, {push: 1.05}),
    K(R.ending + 2.4, ['banker', 'oldman', 'cop'], 'FS', 14, 7, 42, {move: 'pullpush', lead: 0.3, dur: 0.75, push: 1.06}),
    K(R.ending + 4.0, 'banker', 'MCU', -16, 4, 38, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.1}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
