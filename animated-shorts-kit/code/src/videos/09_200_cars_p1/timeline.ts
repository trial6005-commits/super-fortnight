export const FPS = 30;
export const VOICE_END = 29.20;
export const END_REAL = 29.40;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type Seg = {t0: number; t1: number; lines: string[]};
const SEGS: Seg[] = [
  {t0: 0.0, t1: 4.0, lines: ['هاد النصاب باع', 'أكثر من 200 طوموبيل،', 'بلا ما يملك', 'حتى وحدة فيهم.']},
  {t0: 4.0, t1: 8.5, lines: ['كان كيلبس كوستيم أنيق،', 'كيوقف قدام معارض السيارات', 'وكيتسنى الضحية.']},
  {t0: 8.5, t1: 15.0, lines: ['غير يبان ليه شي واحد', 'كيتفرج فطوموبيل،', 'كيقرب منو ويقول ليه:', 'هادي ديالي،', 'وبغيت نبيعها دابا', 'بنص الثمن كاش.']},
  {t0: 15.0, t1: 20.5, lines: ['المشتري كيطمع،', 'كيعطيه الفلوس،', 'والنصاب كيعطيه وصل مزور', 'وكيمشي بحالو.']},
  {t0: 20.5, t1: 26.0, lines: ['ولكن فواحد النهار،', 'المشتري ركب فالطوموبيل', 'وباغي يديماري،', 'ومول المعرض الحقيقي', 'خرج كيجري من الباب.']},
  {t0: 26.0, t1: 29.20, lines: ['واش شدوه', 'ولا قدر يهرب؟', 'تسناو الجزء الثاني.']},
];

export const SHOT_REAL: Record<string, number> = {hook: 0, suit: 4.5, pitch: 8.5, deal: 15.0, cliff: 20.5};
export const SHOT_START: Record<string, number> = {hook: 0, suit: 135, pitch: 255, deal: 450, cliff: 615};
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
