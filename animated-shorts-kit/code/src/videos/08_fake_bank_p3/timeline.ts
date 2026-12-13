// 08_fake_bank_p3: synced to ElevenLabs voiceover (56.27 s, 30 fps)
export const FPS = 30;
export const VOICE_END = 56.27;
export const END_REAL = 56.55;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type ShotSpec = {name: string; start: number; lines: string[]};

const SHOTS: ShotSpec[] = [
  {name: 'hook', start: 0.0, lines: [
    'خمسين واحد واقفين قدام الباب', 'باغين فلوسهم،', 'والصندوق خاوي...', 'شنو دار؟'
  ]},
  {name: 'lie', start: 6.5, lines: [
    'طل عليهم وقال ليهم بهدوء:', 'السيستم طاح اليوم،', 'رجعو غدا الصباح!'
  ]},
  {name: 'flee', start: 15.0, lines: [
    'الناس تيقوه ومشاو...', 'ولكن هو؟', 'جمع الفلوس فالحقيبة', 'وخرج من الباب اللوراني!'
  ]},
  {name: 'closed', start: 23.5, lines: [
    'الغد ليه، الناس رجعو', 'ولقاو المحل مسدود', 'والبلاكة طايحة.'
  ]},
  {name: 'caught', start: 30.0, lines: [
    'البوليس جاو وفتحو تحقيق،', 'حتى شدوه فمحطة التران', 'وهو باغي يهرب!'
  ]},
  {name: 'court', start: 39.0, lines: [
    'فالمحكمة، القاضي سولو:', 'كيفاش ضحكتي على هاد الناس؟', 'قال: الطمع ديالهم هو اللي فتح ليا البنك!'
  ]},
  {name: 'ending', start: 49.5, lines: [
    'تحكم عليه بالسجن،', 'وبقات قصتو أشهر نصبة فالتاريخ.'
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
