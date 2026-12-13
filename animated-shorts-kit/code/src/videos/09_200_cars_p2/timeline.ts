export const FPS = 30;
export const VOICE_END = 27.40;
export const END_REAL = 27.60;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type Seg = {t0: number; t1: number; lines: string[]};
const SEGS: Seg[] = [
  {t0: 0.0, t1: 5.2, lines: ['مول المعرض خرج كيجري', 'يوقف المشتري،', 'ولكن النصاب كان ديجا', 'ذاب وسط الزحام.']},
  {t0: 5.2, t1: 10.2, lines: ['ما حبسش، بالعكس:', 'بدل غير الشارع', 'وعاود نفس الخطة', 'فثلاثة ديال الأحياء المختلفة.']},
  {t0: 10.2, t1: 15.2, lines: ['جمع ثروة كبيرة،', 'والكل كيتساءل:', 'شكون هاد الشبح', 'اللي كيبيع طوموبيلات الناس؟']},
  {t0: 15.2, t1: 19.2, lines: ['البوليس قلبو عليه', 'المدينة كاملة', 'وما لقاوش ليه حتى أثر.']},
  {t0: 19.2, t1: 25.0, lines: ['ولكن فواحد الصباح،', 'قرب من واحد الراجل', 'ودار ليه نفس العرض بنص الثمن،', 'غير هاد المرة كان بوليسي', 'باللباس المدني.']},
  {t0: 25.0, t1: 27.40, lines: ['تسناو الجزء الثالث', 'والأخير.']},
];

export const SHOT_REAL: Record<string, number> = {hook: 0, repeat: 5.5, hunt: 12.0, cliff: 18.0};
export const SHOT_START: Record<string, number> = {hook: 0, repeat: 165, hunt: 360, cliff: 540};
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
