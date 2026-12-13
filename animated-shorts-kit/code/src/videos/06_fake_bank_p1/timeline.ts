// 06_fake_bank_p1: synced to ElevenLabs voiceover (54.60 s, 30 fps)
export const FPS = 30;
export const VOICE_END = 54.60;
export const END_REAL = 54.90;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type ShotSpec = {name: string; start: number; lines: string[]};

const SHOTS: ShotSpec[] = [
  {name: 'hook', start: 0.0, lines: [
    'هاد النصاب', 'كرا محل خاوي،', 'علق بلاكة ديال بنك،', 'والناس بداو كيجيبو ليه', 'فلوسهم بيديهم!'
  ]},
  {name: 'broke', start: 7.0, lines: [
    'كان مفلس', 'وما عندو حتى ريال،', 'ولكن كان ذكي', 'وعارف نفسية الناس.'
  ]},
  {name: 'setup', start: 13.5, lines: [
    'كرا محل فخم', 'فالشارع الرئيسي،', 'حط فيه طاولة وكرسي', 'وكتب برا:', 'أرباح مضمونة 20 فالمية!'
  ]},
  {name: 'day1', start: 23.0, lines: [
    'النهار الأول:', 'جا واحد التاجر', 'وحط ألف دولار.'
  ]},
  {name: 'day2', start: 28.0, lines: [
    'النهار الثاني:', 'جاو عشرة،', 'وجابو عشرات الآلاف.', 'الفلوس كتدخل بحال الشتا!'
  ]},
  {name: 'manager', start: 39.5, lines: [
    'ولكن فواحد الصباح...', 'مدير البنك الحقيقي', 'شاف الزحام.', 'قطع الشارع،', 'ودخل عندو للداخل!'
  ]},
  {name: 'cliff', start: 48.0, lines: [
    'واش تفضح...', 'ولا ضحك حتى على المدير؟', 'تسناو الجزء الثاني!'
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
