export const FPS = 30;
export const VOICE_END = 40.41;
export const END_REAL = 40.65;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type Seg = {t0: number; t1: number; lines: string[]};
const SEGS: Seg[] = [
  {t0: 0.0, t1: 6.8, lines: ['كل ليلة مع الثلاثة دالليل بالضبط،', 'كيدخل نفس الكليان للمحل،', 'وما عمر حتى واحد شاف وجهو مزيان.']},
  {t0: 6.8, t1: 12.8, lines: ['أمين كان خدام فالليل', 'فواحد الحانوت صغير فوسط المدينة،', 'والشارع برا ديما خاوي ومظلم.']},
  {t0: 12.8, t1: 19.8, lines: ['كان كيدخل هاد الراجل', 'لابس شابو كحل وكابوت طويل،', 'كيهز نفس الحاجة من الرف', 'وكيمشي بلا ما ينطق بكلمة.']},
  {t0: 19.8, t1: 27.0, lines: ['النهار الأول أمين حسبو غير راجل ساكت،', 'النهار الثاني بدا كيشك،', 'والنهار الثالث تجرأ وركز معاه مزيان.']},
  {t0: 27.0, t1: 34.8, lines: ['ملي قرب الراجل من البولة ديال المحل...', 'أمين لاحظ واحد الحاجة خلات قلبو يوقف:', 'الراجل ما عندو حتى ظل فوق الأرض!']},
  {t0: 34.8, t1: 40.41, lines: ['فديك اللحظة، الراجل هز راسو', 'وشاف نيشان فعينين أمين!', 'تسناو الجزء الثاني.']},
];

export const SHOT_REAL: Record<string, number> = {hook: 0, amin: 6.8, visitor: 12.8, days: 19.8, shadow: 27.0, cliff: 34.8};
export const SHOT_START: Record<string, number> = {hook: 0, amin: 204, visitor: 384, days: 594, shadow: 810, cliff: 1044};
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
