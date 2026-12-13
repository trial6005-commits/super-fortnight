// 03_bulletproof_vest: synced to actual Moroccan Darija ElevenLabs voiceover (58.28 s, 30 fps)
export const FPS = 30;
export const VOICE_END = 58.28;
export const END_REAL = 58.6;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type ShotSpec = {name: string; start: number; lines: string[]};

const SHOTS: ShotSpec[] = [
  {name: 'hook', start: 0.0, lines: [
    'هاد القسيس', 'لبس تريكو ديال الحرير،', 'عطا للبوليس', 'مسدس عامر،', 'وقال ليهم:', 'تيريو فيا!'
  ]},
  {name: 'mayor', start: 5.45, lines: [
    'كازيمير زغلين تصدم', 'ملي تقتل عمدة المدينة', 'بالرصاص قدام الناس.'
  ]},
  {name: 'trials', start: 10.2, lines: [
    'بغا يصنع درع خفيف', 'كيتلبس تحت الحوايج،', 'وجرب الحديد', 'والقطن والصوف', 'وكلهم فشلو.'
  ]},
  {name: 'silk', start: 15.8, lines: [
    'حتى اكتشف', 'سر غريب:', 'الحرير!'
  ]},
  {name: 'police', start: 18.4, lines: [
    'مشا فرحان', 'عند البوليس والضباط', 'باش يوريهم', 'الاختراع ديالو.'
  ]},
  {name: 'laugh', start: 22.2, lines: [
    'الأول ضحك عليه:', 'حرير يحبس رصاصة؟', 'الثاني قال ليه:', 'هذا هبل!', 'حتى واحد ما بغا يثيق،', 'وحتى واحد ما بغا يجربو.'
  ]},
  {name: 'stand', start: 29.8, lines: [
    'فزغلين دار خطوة مجنونة:', 'لبس السترة ديالو قدامهم،', 'وقف وسط الساحة،', 'وقال للضابط:', 'تيري فصدري!'
  ]},
  {name: 'shot', start: 36.8, lines: [
    'الضابط تردد', 'وعمر السلاح...', 'بوم!', 'الدخان طلع', 'والكل حبس نفسو.'
  ]},
  {name: 'alive', start: 42.8, lines: [
    'زغلين ما طاحش،', 'وما سالش منو', 'حتى نقطة دم.'
  ]},
  {name: 'secret', start: 46.2, lines: [
    'السر؟', 'خيوط الحرير المنسوجة', 'بحال الشبكة', 'كتشتت قوة الرصاصة', 'قبل ما تدخل للجسم.'
  ]},
  {name: 'ending', start: 51.8, lines: [
    'اللي ضحكو عليه', 'بقاو حالين فمهم...', 'والسترة ديال هاد القسيس', 'هي اللي عطاتنا', 'السترة ضد الرصاص', 'ديال اليوم.'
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
