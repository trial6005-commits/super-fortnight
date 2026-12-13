// 07_fake_bank_p2: synced to ElevenLabs voiceover (52.51 s, 30 fps)
export const FPS = 30;
export const VOICE_END = 52.51;
export const END_REAL = 52.80;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type ShotSpec = {name: string; start: number; lines: string[]};

const SHOTS: ShotSpec[] = [
  {name: 'hook', start: 0.0, lines: [
    'مدير البنك الحقيقي', 'دخل يفضحو...', 'ولكن خرج من عندو', 'وهو حاط فيه فلوسو!'
  ]},
  {name: 'pitch', start: 6.5, lines: [
    'النصاب ما تخلعش،', 'استقبلو بابتسامة كبيرة', 'وورّاه الصناديق عامرين كاش.', 'قال ليه: حنا كنستثمرو فالذهب!'
  ]},
  {name: 'greed', start: 18.0, lines: [
    'المدير طمع،', 'وحط هو براسو مبلغ كبير!'
  ]},
  {name: 'boom', start: 23.0, lines: [
    'ومن تما، السمعة طارت فالسما.', 'الناس ولاو كيتزاحمو،', 'كياخد فلوس الجداد', 'ويخلص بيهم القدام!'
  ]},
  {name: 'crash', start: 35.0, lines: [
    'ولكن فواحد النهار،', 'خمسين واحد جاو فدقة وحدة', 'باغين فلوسهم كاملين!', 'الصندوق كان خاوي...'
  ]},
  {name: 'cliff', start: 46.5, lines: [
    'كيفاش هرب منهم؟', 'تسناو الجزء الثالث والأخير!'
  ]},
];

export const SHOT_REAL: Record<string, number> = {};
export const SHOT_START: Record<string, number> = {};
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];

SHOTS.forEach((sh, si) => {
  const t0 = sh.start;
  const t1 = si + 1 < SHOTS.length ? SHOTS[si + 1].start : VOICE_END;
  SHOT_REAL[sh.name] = t0;
  SHOT_START[sh.name] = Math.round(t0 * FPS);
  const allWords = sh.lines.map((l) => l.split(/\s+/).filter(Boolean));
  const totalW = allWords.reduce((s, a) => s + a.length, 0);
  const dur = Math.max(0.4, (t1 - t0) - 0.12);
  let cur = t0 + 0.05;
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
