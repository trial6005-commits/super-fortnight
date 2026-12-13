---
name: moroccan-darija
description: Moroccan Darija (Moroccan Arabic) language rules for writing any Darija text correctly: orthography in Arabic script, dialect choice (koine/western ka- default), pronouns and possessives (ديال + kinship suffixes), verb system (past, ka-present, ghadi-future, bare subjunctive, imperative, ma...sh negation), numerals incl. contracted teens, measures without ديال, demonstratives, interrogatives, connectors, time/motion expressions, and the fusha-avoidance table. Use whenever writing/editing Moroccan Darija dialogue, narration, captions or scripts; pair with moroccan-darija-storytelling for narrative structure.
---

# Moroccan Darija — language rules

Write the Darija people actually speak (mainstream/koine Moroccan, the Casablanca–Rabat–Kenitra media dialect), not Modern Standard Arabic with Darija words sprinkled in. Arabic script by default. This skill is the *language* layer; narrative craft (hooks, cliffs, pacing) lives in `moroccan-darija-storytelling`.

## 1. Which Darija? Pick ONE system per text

Moroccan Arabic splits into **Pre-Hilalian** (old urban Fes/Rabat/Salé/Tétouan, Jebli north, Judeo-Moroccan) and **Hilalian** (western plains 'Aroubi, eastern Oujda, Hassaniya south) groups (Wikipedia, "Moroccan Arabic", Dialects). The socially dominant **koine** — based on Atlantic-coast Hilalian (Gharb/Chaouia/Doukkala) — is what media Darija uses; our default target.

Prefix systems by region (Wikipedia, "Present tense"): mainstream **ka-** (northern/koine), southern **ta-**, northern 2nd person **de-** (Tangier exception: te-), eastern Oujda often bare prefix. **Never mix systems in one script.** Default to ka- unless the character/story is explicitly northern (then ti-/de- consistently) or southern (ta-).

## 2. Orthography (Arabic script)

- Write what is said, in Arabic letters. No standard body exists; be consistent inside one text.
- Locative/possessive clitic is written **فـ** before everyday nouns: فالدار، فالصندوق، فالمسبح — not في. (Classical formulas exempt, see §11.)
- **City/proper names without the article take فـ attached directly:** فقنيطرة، فمراكش، فطنجة، فوجدة، فأكادير — never فـ القنيطرة / فـ مراكش as two words. Names that themselves include ال keep it: فالدار البيضاء، فالرباط، فالحسيمة. (User-confirmed: فقنيطرة.)
- Short vowels collapse in speech (the /ə/ of Classical Arabic merges and is mostly deleted, leaving consonant clusters — Wikipedia, "Phonology": clusters are never simplified, geminates stay). Write the spoken form: نكتب (nkteb), كنكتب، دخلنا. Do not insert helper vowels to make words look fusha.
- Shadda is written where doubling is pronounced (شدّ، حمّل). Hamza: write ء/ئ/ؤ only where pronounced; most speakers drop initial hamza (الأول → اللول, §8).
- Numbers in spoken lines are **spelled words** (ثلاثة أيام، ربعطاشر عام) — digits only in titles/metadata/production notes.
- Latin "chat alphabet" (3=ع، 7=ح، 9=ق، 2=ء) exists for textspeak (Wikipedia, "Writing") — use only if the user explicitly asks for Franco; default is Arabic script.

## 3. Pronouns

Independent: أنا، نتا/نتي، هو/هي، حنا، نتوما، هوما.
Object/possessive clitics attach to verbs and nouns: شفتو (I saw him), عطاها (he gave her it), قالهالي (he said it to me), كتابي (my book).
Negation wraps the whole verbal cluster including clitics: ما كتبتهاش ليه (Wikipedia, "Negation": the ma-...-ʃi circumfix surrounds the entire verbal composite).

## 4. Possession — two systems, do not confuse them

- **ديال + pronoun/noun** for things: ديالي، ديالك، ديالو، الطوموبيل ديال عمر ("Omar's car" also عمر's alone: الطوموبيل ديالو).
- **Direct suffix on kinship/body/social nouns** (no ديال, no article): **خويا** (my brother) not الخو ديالي; ختي، بّا (my father, lit. "my ba"), مّا/أمي (my mother), ولدي، بنتي، صاحبي، جاري. Rule: if a native speaker says it with a suffix, never Analytic-ize it with ديال or definite article. Worked correction: عندي واحد **خويا صغير** (not الخو الصغير).

## 5. Numerals, measures, age (the most corrected area)

Cardinals 1–10 (Wikivoyage phrasebook; short forms used directly before a noun):
واحد/وحدة، جوج، ثلاثة (short تلت)، ربعة (ربع)، خمسة (خمس)، ستة (ست)، سبعة (سبع)، تمنية (تمن)، تسعود (تسع)، عشرة (عشر).
Tens/hundreds: عشرين، ثلاثين... تسعين، مية، جوج مية، خمسمية، ألف (fixed loan الف).
**Teens contract to a single word** — unit + عشر fuse (pattern; spelling varies by region, follow the speaker):
11 حداش، 12 طناش، 13 تلطاش، 14 رباطش — user-confirmed form in this project: **ربعطاشر**، 15 **خمسطاش** (user-confirmed; not خمطاش)، 16 سطاش، 17 سبعطاش، 18 ثمنطاش، 19 تسعطاش. Never write ربعة عشر / اثنا عشر in spoken Darija.
**Measures take no ديال:** number + measure noun bare — خمسة مترو (not خمسة ديال المترو)، خمسة دراهم، مية درهم، ثلاثة أيام، عشرين عام. ديال appears only for possession/identity (الخمسة ديال الدراهم = "the [specific] five dirhams"), never to measure.
Age uses عندو/عندها + number: عندو ربعطاشر عام (not ربعة عشر عام)، عندو خمسطاش عام.

## 6. Verb system (koine ka-)

Past (dictionary = 3msg, e.g. كتب "he wrote"): كتبت، كتبتي، كتب، كتبت، كتبنا، كتبتو، كتبو. Stem vowel drops before vowel suffixes (كتبتْ → كتبتُ/ketbu "they wrote").
Present: **كا/كي + person prefix + stem**: كنعاود، كتعاود، كيعاود، كنعاودو، كتعاودو، كيعاودو. (North: ti-/de- system instead, §1 — never both.)
Future: **غادي + bare stem** (prefix dropped): غادي نعاود، غادي يكتب. Northern variants: غا، ها، عا (Wikipedia). Negated future: ما غاديش + stem.
Subjunctive/infinitive: bare stem after بغيت/باش/حتى/قبل ما: بغيت نكتب، باش يمشي، حتى يوصل، قبل ما يخرج.
Imperative: bare stem + number suffixes: كتب (m.sg)، كتبي (f.sg)، كتبو (pl). Come = **أجي** (sg)، **أجيو** (pl) — never the fusha-flavoured تعالاو/تعالى as a plural imperative.
Negation: circumfix **ما … ش** around the whole verb (+ clitics inside): ما كتبتش، ما كنكتبش، ما غاديش نكتب. Negative pronouns take no ش: والو (nothing)، حتى حاجة (nothing)، حتى واحد (nobody): حتى واحد ما غادي يكتب.
Question word واش precedes the negated/future cluster unchanged: واش ما غاديش يكتب؟

## 7. Demonstratives, interrogatives, connectors

Demonstratives: هاد/هادا/هادي/هادو (near), داك/ديك/دوك (far). Locative: فـ + noun.
Interrogatives: شنو (what)، علاش (why)، فين (where)، فوقاش/وقتاش (when)، كيفاش (how)، شحال (how much/many)، شكون (who)، واش (yes/no). Never: ماذا، لماذا، متى، أين in spoken lines.
Connectors: ملي/فاش/منين (when)، من بعد، قبل ما، باش (so that)، حيت/حيتاش (because)، داكشي علاش (that's why)، على قبل، واخا (although)، حتى هو/زيد (also)، عاوتاني (again)، غير (only/just)، باقي (still)، واقيلا (seems/probably)، زعما (allegedly)، بزاف (very/a lot)، دابا (now)، صافي (done/closure).
Discourse glue for narration: شوف (look), سمع (listen), غادي, شنو وقع.

## 8. Time and motion expressions (worked corrections)

- "In the beginning/first" = **فاللول** (not فـ الأول — fusha ordinal). Likewise الأول as adjective in Darija speech is usually اللول.
- Manner of motion: use the **verb**, not a masdar phrase: نزلنا **كانجريو** (we came down running) — not نزلنا بالجري. If a verb exists for the action, conjugate it.
- "Come here" plural command: **أجيو** (not تعالاو).
- Clock anchors spoken: مع الثلاثة، الثمنية ديال الليل، الربعة ونص ديال الصباح. Spelled, never digits.

## 9. Core verb lexicon (spoken forms)

قال/قلت، جا/جيت، مشا/مشيت، دار/درت، شاف/شفت، سمع/سمعت، عرف/عرفت، بغا/بغيت، قدر/قدرت، دوز/دوزت، كتب/كتبت، دخل/دخلت، خرج/خرجت، وقف/وقفت، جلس/جلست، ناض/نضت، جا بمعنى أتى، جرا/كايجري (run)، مشا كيجري.
Object clitics: ـو (him/it m)، ـها (her/it f)، ـني (me)، ـك (you)، ـنا (us)، ـهم (them).
Spelling preference: write the clitic attached (شفتها، قال ليا).

## 10. Fusha-avoidance table (spoken lines)

| Never (MSA) | Write (Darija) |
|---|---|
| لماذا / ماذا / متى / أين | علاش / شنو / فوقاش / فين |
| الآن / لحد الآن | دابا / حتى دابا |
| جداً / أيضاً / لذلك | بزاف / حتى هو / داكشي علاش |
| عندما / يجب / أكثر من | ملي / خاص / كتر من |
| لا يوجد / لم يعد / لن يكون | ما كاينش / ما بقاش / ما غاديش يكون |
| قبل أن / الإنسان | قبل ما / بنادم |
| في + noun | فـ + noun |
| فـ القنيطرة | فقنيطرة |
| الأول (in speech) | اللول / فاللول |
| ربعة عشر / خمسة ديال المترو | ربعطاشر / خمسة مترو |
| الخو الصغير (my brother) | خويا صغير |
| تعالاو | أجيو |
| نزلنا بالجري | نزلنا كانجريو |

## 11. Exemptions and loans

Fixed religious/folk formulas keep classical wording: أعوذ بالله من الشيطان الرجيم، لا حول ولا قوة إلا بالله، يا سادة يا كرام. Natural loans stay, in Arabic script: طوموبيل، كاميو، تليفون، واتساب، لايك، كومنتير، بارتاجي. "Arabic script only" governs the alphabet, not a purist lexicon.
Regional notes worth knowing before writing a character: north prefers ti-/de- prefixes and preserves ق; Casablanca koine often ق→گ; /dʒ/→/ʒ/ generally, but /ɡ/ before sibilants/rhotics (Wikipedia, "Phonology"). Pick a region per character and stay consistent.

## 12. Self-check before delivery

- [ ] One prefix system throughout (ka- / ti-de- / ta-) — never mixed.
- [ ] Every verb after باش/حتى/قبل ما is bare imperfect; future negation is ما غاديش + stem.
- [ ] Kinship with suffix خويا/ختي/بّا — no ديال, no ال on possessed kin.
- [ ] Teens contracted (حداش…تسعطاش); measures bare (خمسة مترو، مية درهم) — no ديال.
- [ ] فـ not في; cities without ال take فـ attached (فقنيطرة); demonstratives هاد/داك; interrogatives Darija set (شنو، علاش، فين، فوقاش، شحال).
- [ ] Imperatives: أجي/أجيو، كتب/كتبي/كتبو — no تعالاو.
- [ ] Motion uses verbs (كانجريو) not masdar phrases (بالجري).
- [ ] فاللول not فـ الأول; spelled numerals everywhere in spoken text.
- [ ] Fusha scan clean (§10); exemptions only (§11).
- [ ] Read aloud: any form a native speaker would never say gets fixed, however grammatical it looks.

## Sources

- "Moroccan Arabic", Wikipedia (en.wikipedia.org/wiki/Moroccan_Arabic), accessed Dec 2026 — dialects/koine, phonology (vowel collapse, clusters, emphatics, q~g, dʒ~ʒ), writing systems, verb paradigms (past/present ka-/ta-/de-, future ġa/ġadi/ha, subjunctive, imperative), negation circumfix ma-...-ʃi with clitics, negative pronouns.
- "Moroccan Arabic phrasebook", Wikivoyage (en.wikivoyage.org) — numerals 1–10 with short (pre-noun) forms, tens/hundreds, days, clock-time patterns, everyday phrases.
- moroccan-darija-storytelling skill (user-supplied, Dec 2026; measured from Moroccan channels bermon, NoOne Stories, قصص مغربية واقعية, Badir Aziz) — discourse markers, verb paradigm in Arabic script, anti-fusha table, kinship address, spelling conventions (فـ، ديال، numbers spelled).
- Native-speaker corrections in this project (user): خويا صغير؛ ربعطاشر عام؛ خمسة مترو؛ أجيو؛ فاللول؛ كانجريو؛ **خمسطاش** (15, not خمطاش)؛ **فقنيطرة** (city names take فـ attached, not فـ القنيطرة) — recorded in §2/§4/§5/§6/§8/§10 as worked examples. User-confirmed forms override generic tables.
