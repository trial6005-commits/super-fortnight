"""ENGINE tool: real script + ASR word timings -> src/videos/<id>/timeline.ts (identity timeline).
usage: python align_script.py <script.txt> <words.json> <voice audio> <out timeline.ts> [--no-caps]

script.txt : the narration, Darija in Arabic script, with [shotname] inline before the first word
             of each beat. Lines starting with '#' and '---' are ignored.
words.json : faster-whisper word timings (asr_words.py) or [[w,s,e],...].

Unlike timeline.py this keeps the SCRIPT words (never the ASR spelling): every script token takes
the timing of its aligned ASR word, and tokens the ASR missed are interpolated between their
neighbours, so the clock is always the real voice. --no-caps writes CAPS = [].
"""
import json, re, sys, subprocess, difflib

scr, wj, wav, out = sys.argv[1:5]
no_caps = "--no-caps" in sys.argv[5:]

AR_DIAC = re.compile(r"[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]")
PUNCT = re.compile(r"[^\w\u0600-\u06FF]+")


def norm(s: str) -> str:
    s = AR_DIAC.sub("", s)
    s = PUNCT.sub("", s)
    s = (s.replace("أ", "ا").replace("إ", "ا").replace("آ", "ا")
          .replace("ى", "ي").replace("ة", "ه").replace("ؤ", "و").replace("ئ", "ي"))
    return s.lower()


raw = open(scr, encoding="utf-8").read()
toks, marks = [], {}
for line in raw.splitlines():
    line = line.strip()
    if not line or line.startswith("#") or set(line) <= {"-"}:
        continue
    for t in line.split():
        m = re.fullmatch(r"\[(\w+)\]", t)
        if m:
            marks[len(toks)] = m.group(1)
        else:
            toks.append(t)

W = json.load(open(wj, encoding="utf-8"))
W = [(x["w"], float(x["s"]), float(x["e"])) if isinstance(x, dict) else tuple(x) for x in W]
W = [(w.strip(), round(s, 3), round(e, 3)) for w, s, e in W if w.strip()]

a = [norm(t) for t in toks]
b = [norm(w[0]) for w in W]
# DP alignment on CHARACTER similarity (ASR spelling of Darija is never exact: "بوحدو" -> "بوحده").
# 1:1 substitution cost 1-ratio, gap cost .85 -> a word the ASR dropped/merged becomes one gap.
ratio_cache = {}

def ratio(x: str, y: str) -> float:
    k = (x, y)
    if k not in ratio_cache:
        ratio_cache[k] = difflib.SequenceMatcher(None, x, y, autojunk=False).ratio()
    return ratio_cache[k]

GAP = 0.85
n, m = len(a), len(b)
INF = 1e9
D = [[INF] * (m + 1) for _ in range(n + 1)]
BT = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(n + 1):
    D[i][0] = i * GAP
for j in range(m + 1):
    D[0][j] = j * GAP
for i in range(1, n + 1):
    for j in range(1, m + 1):
        r = ratio(a[i - 1], b[j - 1])
        sub = D[i - 1][j - 1] + (1 - r) if r >= 0.45 else INF
        dele = D[i - 1][j] + GAP
        ins = D[i][j - 1] + GAP
        best, how = sub, 0
        if dele < best:
            best, how = dele, 1
        if ins < best:
            best, how = ins, 2
        D[i][j], BT[i][j] = best, how
idx = {}
i, j = n, m
while i > 0 and j > 0:
    how = BT[i][j]
    if how == 0:
        idx[i - 1] = j - 1
        i, j = i - 1, j - 1
    elif how == 1:
        i -= 1
    else:
        j -= 1
if not idx:
    sys.exit("alignment failed: no script token matched the ASR words")

# interpolate unmatched script tokens between matched neighbours
keys = sorted(idx)
times = []
for i in range(len(toks)):
    if i in idx:
        j = idx[i]
        times.append([W[j][1], W[j][2]])
    else:
        prev = max([k for k in keys if k < i], default=None)
        nxt = min([k for k in keys if k > i], default=None)
        if prev is None and nxt is None:
            times.append([0.0, 0.0])
        elif prev is None:
            s0 = max(0.0, W[idx[nxt]][1] - 0.4 * (nxt - i))
            span = W[idx[nxt]][1] - s0
            times.append([s0 + span * (i / nxt), s0 + span * ((i + 1) / nxt)])
        elif nxt is None:
            e0 = times[prev][1]
            dur = max(0.15, (W[idx[prev]][2] - W[idx[prev]][1]))
            times.append([e0 + dur * (i - prev - 1), e0 + dur * (i - prev)])
        else:
            s0, e1 = times[prev][1], W[idx[nxt]][1]
            gap = max(0.05, e1 - s0)
            step = (i - prev) / (nxt - prev)
            times.append([s0 + gap * (i - prev - 1) / (nxt - prev), s0 + gap * step])

# monotonic, non-overlapping
for i in range(1, len(times)):
    if times[i][0] < times[i - 1][1]:
        times[i][0] = times[i - 1][1]
    if times[i][1] <= times[i][0]:
        times[i][1] = times[i][0] + 0.06
for i in range(len(times) - 1):
    if times[i][1] > times[i + 1][0]:
        times[i][1] = times[i + 1][0]

dur = float(subprocess.check_output(
    ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav]).decode())
shot_real = {}
first = True
for i, name in sorted(marks.items()):
    shot_real[name] = 0.0 if first else round(times[i][0], 3)
    first = False

words = [[toks[i], round(times[i][0], 3), round(times[i][1], 3)] for i in range(len(toks))]
caps = []
if not no_caps:
    i = 0
    while i < len(words):
        j = i
        while j + 1 < len(words) and j - i < 2 and not re.search(r"[,.?!;:…]$", words[j][0]) \
                and words[j + 1][1] - words[j][2] <= 0.25:
            j += 1
        caps.append([i, j])
        i = j + 1

J = lambda o: json.dumps(o, ensure_ascii=False)
src = f'''// GENERATED by engine/tools/align_script.py — script words, real voice clock, captions {"OFF" if no_caps else "on"}
export const FPS = 30;
export const OLD_TOTAL = {round(dur * 30)};
export const WORDS: [string, number, number][] = {J(words)};
export const CAPS: [number, number][] = {J(caps)};
export const SHOT_START: Record<string, number> = {J({k: round(v * 30) for k, v in shot_real.items()})};
export const SHOT_REAL: Record<string, number> = {J(shot_real)};
export const WORDS_REAL: [string, number, number][] = {J(words)};
export const END_REAL = {dur:.2f};
export const VOICE_END = {dur:.3f};
export const WARP: [number, number][] = [[0, 0], [{dur:.3f}, {dur:.3f}]];
export const warp = (t: number) => t;
'''
open(out, "w", encoding="utf-8").write(src)
print(f"shots {len(shot_real)} words {len(words)} (matched {len(idx)}/{len(toks)}) caps {len(caps)} dur {dur:.2f}")
print("shots:", {k: round(v, 2) for k, v in shot_real.items()})
