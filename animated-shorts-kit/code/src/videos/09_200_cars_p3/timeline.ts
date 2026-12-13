export const FPS = 30;
export const VOICE_END = 24.87;
export const END_REAL = 25.10;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type Seg = {t0: number; t1: number; lines: string[]};
const SEGS: Seg[] = [
  {t0: 0.0, t1: 4.3, lines: ['عرض عليه طوموبيل', 'بنص الثمن،', 'وما عارفش أنه كيهضر', 'مع بوليسي.']},
  {t0: 4.3, t1: 10.3, lines: ['البوليسي دار راسو مقتنع', 'وجبد الفلوس،', 'وفنفس اللحظة طلعو البوليس', 'من كل جهة وشدوه.']},
  {t0: 10.3, t1: 16.0, lines: ['فالمحكمة، القاضي تصدم', 'من الجرأة ديالو وسولو:', 'كيفاش قدرتي تبيع 200 طوموبيل', 'ماشي ديالك؟']},
  {t0: 16.0, t1: 21.0, lines: ['النصاب ضحك وقال:', 'سيدي القاضي،', 'ملي كتعرض نص الثمن،', 'الطمع كيعمي بنادم', 'وما كيسولش.']},
  {t0: 21.0, t1: 24.87, lines: ['تحكم عليه بالسجن،', 'وبقات قصتو أشهر نصبة', 'فبيع الطوموبيلات.']},
];

export const SHOT_REAL: Record<string, number> = {hook: 0, trap: 4.5, court: 10.5, ending: 19.5};
export const SHOT_START: Record<string, number> = {hook: 0, trap: 135, court: 315, ending: 585};
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];

SEGS.forEach((sg) => {
  const allWords = sg.lines.map((l) => l.split(/\s+/).filter(Boolean));
  const totalW = allWords.reduce((s, a) => s + a.length, 0);
  const dur = Math.max(0.3, (sg.t1 - sg.t0) - 0.08);
  let cur = sg.t0 + 0.03;
  for (const chunk of allWords) {
    const a = WORDS.length;
    for (const w of chunk) {
      const wd = dur / totalW;
      WORDS.push([w, Number(cur.toFixed(3)), Number((cur + wd * 0.92).toFixed(3))]);
      cur += wd;
    }
    const b = WORDS.length - 1;
    if (b >= a) CAPS.push([a, b]);
  }
});
export const WORDS_REAL = WORDS;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
