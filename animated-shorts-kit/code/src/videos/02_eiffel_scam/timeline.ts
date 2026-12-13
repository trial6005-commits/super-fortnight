// 02_eiffel_scam (v3): synced to actual Moroccan Darija ElevenLabs voiceover (83.96 s, 30 fps)
export const FPS = 30;
export const VOICE_END = 83.96;
export const END_REAL = 84.3;
export const OLD_TOTAL = Math.round(END_REAL * FPS);

type ShotSpec = {name: string; start: number; lines: string[]};

const SHOTS: ShotSpec[] = [
  {name: 'hook', start: 0.0, lines: [
    'طلب رشوة', 'من واحد التاجر', 'باش يبيع ليه', 'برج إيفل،', 'والغريب أن الرشوة', 'هي اللي خلاتو', 'يتيق.'
  ]},
  {name: 'news', start: 6.0, lines: [
    'فيكتور لوستيغ', 'قرا خبر فجريدة', 'كيقول باللي', 'برج إيفل كيصدي', 'وصيانتو غالية بزاف.'
  ]},
  {name: 'prep', start: 11.8, lines: [
    'طبع وراق مزورين', 'ديال الوزارة،', 'كرا طوموبيل فخمة،', 'وعرض على خمسة', 'ديال كبار تجار الحديد', 'لأغلى أوطيل فباريس.'
  ]},
  {name: 'pitch', start: 19.2, lines: [
    'قال ليهم بصوت هابط:', 'الدولة قررت', 'تريب برج إيفل', 'وتبيعو كـ 7000 طن', 'ديال الحديد،', 'ولكن فالسر', 'باش الناس ما يثوروش.'
  ]},
  {name: 'rule3', start: 27.3, lines: [
    'الأول شك ومشا.', 'الثاني ضحك عليه', 'وقال: هذا هبل!', 'ومشا.', 'بقا غير واحد:', 'أندري بواسون.'
  ]},
  {name: 'wife', start: 35.4, lines: [
    'بواسون كان باغي', 'يدخل لعالم الكبار،', 'ولكن مراتو حذراتو', 'وقالت ليه:', 'هادشي سريع بزاف،', 'راه كينصب عليك!'
  ]},
  {name: 'doubt', start: 42.0, lines: [
    'بواسون بدا كيتراجع', 'وكان غادي يلغي', 'كلشي.'
  ]},
  {name: 'bribe', start: 45.2, lines: [
    'وهنا دار لوستيغ', 'أذكى حركة.', 'قرب منو وهمس ليه:', 'الصالير ديالي فالوزارة', 'قليل بزاف...', 'إلا بغيتي الصفقة،', 'عطيني 70 ألف فرنك', 'رشوة.'
  ]},
  {name: 'genius', start: 55.0, lines: [
    'شوف الذكاء:', 'بواسون ما خافش،', 'بالعكس... ارتاح!', 'قال فراسو:', 'نصاب ما يطلبش رشوة...', 'هذا مسؤول حكومي', 'فاسد بصح!'
  ]},
  {name: 'payoff', start: 63.6, lines: [
    'فعطاه 250 ألف فرنك', 'ثمن البرج،', 'وزادو 70 ألف كاش.'
  ]},
  {name: 'escape', start: 68.4, lines: [
    'لوستيغ شد التران', 'وهرب لفيينا،', 'وبقا كل نهار', 'كيقرا الجرائد', 'كيتسنى الفضيحة.'
  ]},
  {name: 'shame', start: 73.4, lines: [
    'والو! بواسون حشم', 'يقول للبوليس:', 'شريت برج إيفل', 'وتنصب عليا.'
  ]},
  {name: 'ending', start: 78.2, lines: [
    'رجع من بعد ست شهور', 'وحاول يبيعو مرة ثانية...', 'غير هاد المرة،', 'الشاري عيط للبوليس.'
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
  const dur = Math.max(0.4, (t1 - t0) - 0.14);
  let cur = t0 + 0.06;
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
