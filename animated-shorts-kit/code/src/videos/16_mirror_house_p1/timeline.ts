// 16_mirror_house — PART 1 «الستارة» · single voice file 43.650563 s.
// Word timings are weighted by line length across hand-placed segments (no ASR, no captions).
export const FPS = 30;
export const VOICE_END = 43.65;
export const END_REAL = 43.65;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type Seg = {t0: number; t1: number; lines: string[]};
const SEGS: Seg[] = [
  {t0: 0.0, t1: 5.6, lines: ['كل دار فيها مراية… ولكن ماشي كل مراية كتشوفك.']},
  {t0: 5.6, t1: 10.6, lines: ['سلمى رجعت لدار جدتها المهجورة، فوسط فاس القديمة.']},
  {t0: 10.6, t1: 17.4, lines: ['الدار كانت ساكتة بحال قبر، الغبرة كتغطي كلشي، والمرايا كاملين مغطيين بالستارات الكحلين.']},
  {t0: 17.4, t1: 21.8, lines: ['قالت لراسها: «غير الجدة كانت كتخاف على المرايا.»']},
  {t0: 21.8, t1: 27.4, lines: ['ولكن فالثالثة دالصباح، حيّدات الستارة على مراية الصالون باش تشوف وجهها.']},
  {t0: 27.4, t1: 31.6, lines: ['الوجه كان ديالها. ولكن الانعكاس… تأخر ثانية.']},
  {t0: 31.6, t1: 35.4, lines: ['تبسمات. الانعكاس ما تبسمش.']},
  {t0: 35.4, t1: 39.6, lines: ['دارت باش تشوف واش كاين شي حد وراها، وكيفما دارت… الانعكاس دار قبلها.']},
  {t0: 39.6, t1: 43.65, lines: ['ومن ورا الزاج، صوت الجدة اللي ماتت من عشر سنين، قال بهدوء: «سلمى… ما تدوريش.»']},
];

// shot names + their real start times (also the take names in takes.ts)
export const SHOT_REAL: Record<string, number> = {
  hook: 0.0,
  return: 5.6,
  dust: 10.6,
  scoff: 17.4,
  unveil: 21.8,
  lag: 27.4,
  smile: 31.6,
  turn: 35.4,
  voice: 39.6,
};
export const SHOT_START: Record<string, number> = Object.fromEntries(Object.entries(SHOT_REAL).map(([k, t]) => [k, Math.round(t * FPS)]));

export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
SEGS.forEach((sg) => {
  // per-line pause: the tagged script's [pause] / [short pause] / «…» beats
  const chunks = sg.lines.map((l) => l.replace(/[«»]/g, ' ').split(/[\s،.]+/).filter(Boolean));
  const totalW = chunks.reduce((s, a) => s + a.length, 0);
  const dur = Math.max(0.3, sg.t1 - sg.t0 - 0.12);
  let cur = sg.t0 + 0.04;
  for (let c = 0; c < chunks.length; c++) {
    const a = chunks[c];
    const wd = dur / totalW;
    for (const w of a) { WORDS.push([w, +cur.toFixed(3), +(cur + wd * 0.9).toFixed(3)]); cur += wd; }
    if (c < chunks.length - 1) cur += 0.18; // [pause] between sentences
  }
});

export const WORDS_REAL = WORDS;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
