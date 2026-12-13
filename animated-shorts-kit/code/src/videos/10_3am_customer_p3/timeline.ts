export const FPS = 30;
export const VOICE_END = 33.20;
export const END_REAL = 33.45;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type Seg = {t0: number; t1: number; lines: string[]};
const SEGS: Seg[] = [
  {t0: 0.0, t1: 5.5, lines: ['قال ليه بصوت بارد بحال الثلج:', 'أمين... جيت ناخد الأمانة ديالي.']},
  {t0: 5.5, t1: 9.8, lines: ['أمين سولو وهو كيرجف:', 'شكون نتا؟ وشنو بغيتي مني؟']},
  {t0: 9.8, t1: 18.0, lines: ['الراجل حيد الشابو ديالو بشوية،', 'وأمين تصدم ملي شاف وجهو...', 'كان كيشبه لجار قديم مات قبل 20 عام!']},
  {t0: 18.0, t1: 25.0, lines: ['هاد الحانوت كان ديالي،', 'ودفنت فيه سر ما بغيتش يخرج...', 'واليوم جيتي تاخد بلاصتي!']},
  {t0: 25.0, t1: 28.5, lines: ['البولة ديال المحل تفرگعات،', 'والظلام غطى كلشي!']},
  {t0: 28.5, t1: 33.20, lines: ['الصباح، مول المحل لقى الحانوت خاوي،', 'غير الشابو الكحل محطوط فوق الطاولة.']},
];

export const SHOT_REAL: Record<string, number> = {hook: 0, ask: 5.5, face: 9.8, secret: 18.0, boom: 25.0, ending: 28.5};
export const SHOT_START: Record<string, number> = {hook: 0, ask: 165, face: 294, secret: 540, boom: 750, ending: 855};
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
