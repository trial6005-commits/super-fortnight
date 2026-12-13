export const FPS = 30;
export const VOICE_END = 36.10;
export const END_REAL = 36.35;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type Seg = {t0: number; t1: number; lines: string[]};
const SEGS: Seg[] = [
  {t0: 0.0, t1: 5.0, lines: ['أمين جمد فبلاصتو،', 'والراجل اللي بلا ظل', 'خرج من الباب وذاب فالظلام!']},
  {t0: 5.0, t1: 11.2, lines: ['أمين ما قدرش يصبر،', 'خرج كيجري وراه للشارع الخاوي', 'باش يعرف فين كيمشي كل ليلة.']},
  {t0: 11.2, t1: 17.5, lines: ['تبعو من بعيد خطوة بخطوة،', 'والضباب كان كينزل على الزنقة', 'والضو ديال البوطوات كيرمش.']},
  {t0: 17.5, t1: 25.0, lines: ['وفجأة، الراجل وقف قدام حيطة', 'مبنية بالياجور مسدودة،', 'ودخل وسط الحيط بحال الدخان واختفى!']},
  {t0: 25.0, t1: 29.8, lines: ['أمين رجع للمحل وهو كيرجف،', 'وحلف ما يعاودش يشوف فيه.']},
  {t0: 29.8, t1: 36.10, lines: ['ولكن الليلة اللي موراها، مع الثلاثة بالضبط...', 'الراجل رجع، وهاد المرة نطق بسمية أمين!', 'تسناو الجزء الثالث والأخير.']},
];

export const SHOT_REAL: Record<string, number> = {hook: 0, chase: 5.0, fog: 11.2, wall: 17.5, fear: 25.0, cliff: 29.8};
export const SHOT_START: Record<string, number> = {hook: 0, chase: 150, fog: 336, wall: 525, fear: 750, cliff: 894};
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
