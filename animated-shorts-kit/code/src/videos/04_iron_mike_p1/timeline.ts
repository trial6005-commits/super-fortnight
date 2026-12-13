// 04_iron_mike_p1: synced to actual Moroccan Darija ElevenLabs voiceover (52.04 s, 30 fps)
export const FPS = 30;
export const VOICE_END = 52.04;
export const END_REAL = 52.35;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type ShotSpec = {name: string; start: number; lines: string[]};

const SHOTS: ShotSpec[] = [
  {name: 'hook', start: 0.0, lines: [
    'هاد الراجل', 'عطاوه السم،', 'جمدوه فالثلج،', 'وضربوه بطوموبيل...', 'وكل مرة كان كيفيق', 'ويقول ليهم:', 'زيدوني كاس!'
  ]},
  {name: 'mike', start: 6.6, lines: [
    'مايكل مالوي', 'كان راجل مسكين', 'وكبير فالعمر،', 'عايش فالزنقة.'
  ]},
  {name: 'plot', start: 10.7, lines: [
    'ثلاثة ديال صحابو', 'دارو فيه خطة خبيثة:', 'أمنو على حياتو', 'بـ 3500 دولار،', 'وبغاو يقتلوه', 'باش ياخدو الفلوس.'
  ]},
  {name: 'try1', start: 18.2, lines: [
    'المحاولة الأولى:', 'خلطو ليه الشراب', 'مع السم والكحول.', 'شربو كامل...', 'ورجع ليهم الغد ليه', 'كيضحك!'
  ]},
  {name: 'try2', start: 25.0, lines: [
    'المحاولة الثانية:', 'عطاوه السردين', 'فاسد ومسموم.', 'كلاهو وقال ليهم:', 'بنين، زيدوني!'
  ]},
  {name: 'try3', start: 31.3, lines: [
    'المحاولة الثالثة:', 'فليلة باردة،', 'رميوه فالثلج', 'باش يتجمد ويموت.', 'ولكن الصباح،', 'دخل عليهم وقال ليهم:', 'الجو بارد اليوم!'
  ]},
  {name: 'taxi', start: 40.9, lines: [
    'العصابة هنا', 'فقدو عقلهم.', 'ركبو فطاكسي،', 'وتسناوه يخرج للشارع...', 'وكسيراو عليه', 'بأقصى سرعة!'
  ]},
  {name: 'cliff', start: 47.4, lines: [
    'بوم!', 'واش هاد المرة مات...', 'ولا مازال غادي يفيق؟', 'تسناو الجزء الثاني!'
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
