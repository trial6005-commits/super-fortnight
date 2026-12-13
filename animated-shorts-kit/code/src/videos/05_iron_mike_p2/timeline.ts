// 05_iron_mike_p2: synced to actual Moroccan Darija ElevenLabs voiceover (42.76 s, 30 fps)
export const FPS = 30;
export const VOICE_END = 42.76;
export const END_REAL = 43.05;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type ShotSpec = {name: string; start: number; lines: string[]};

const SHOTS: ShotSpec[] = [
  {name: 'hook', start: 0.0, lines: [
    'ضربوه بطاكسي', 'بسرعة 70 كيلومتر', 'فالساعة...', 'ولكن الصدمة', 'أنه ما ماتش!'
  ]},
  {name: 'hosp', start: 4.7, lines: [
    'مايكل تهرسو ليه عظامو', 'ودخلوه للسبيطار،', 'ولكن بقا حي.'
  ]},
  {name: 'gas', start: 9.0, lines: [
    'العصابة تخلعو', 'حيت الفلوس غادي تضيع،', 'وبقاو كيقلبو عليه', 'حتى لقاوه.', 'استغلو أنه ناعس', 'واستعملو الغاز...', 'وهكا قدروا يقتلوه.'
  ]},
  {name: 'cash', start: 18.8, lines: [
    'فرحو بزاف', 'وخداو فلوس التأمين،', 'وحسبو باللي الجريمة دازت', 'بلا ما يعيق حد.'
  ]},
  {name: 'rumor', start: 24.0, lines: [
    'ولكن فالحومة،', 'الناس بداو كيتعاودو', 'على الراجل اللي ما بغاش يموت.', 'الإشاعة وصلات', 'لودن البوليس!'
  ]},
  {name: 'probe', start: 29.8, lines: [
    'البوليس فتحو تحقيق،', 'جبدو الجثة،', 'ولقاو آثار السم', 'والضرب والغاز.'
  ]},
  {name: 'ending', start: 35.0, lines: [
    'تشدو كاملين،', 'واعترفو بكلشي فالمحكمة.', 'والطمع ديال 3500 دولار...', 'خلاهم يخلصو الثمن', 'بحياتهم فالأخير.'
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
