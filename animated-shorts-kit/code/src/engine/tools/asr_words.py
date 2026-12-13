"""ENGINE tool: audio -> word timings (faster-whisper), for timeline.py.
usage: python asr_words.py <audio> <out.json> [model=small] [lang=ar]

Writes [{"w": word, "s": start_sec, "e": end_sec}, ...].
The words are ASR text, not the script: timeline.py aligns them to the real script
with difflib, so ASR spelling mistakes only cost alignment, never the caption text.
"""
import sys, json
from faster_whisper import WhisperModel

audio, out = sys.argv[1], sys.argv[2]
model_name = sys.argv[3] if len(sys.argv) > 3 else "small"
lang = sys.argv[4] if len(sys.argv) > 4 else "ar"

model = WhisperModel(model_name, device="cpu", compute_type="int8", cpu_threads=8)
segments, info = model.transcribe(
    audio, language=lang, word_timestamps=True, vad_filter=False, beam_size=5,
    condition_on_previous_text=False,
)
words = []
for seg in segments:
    for w in (seg.words or []):
        t = w.word.strip()
        if t:
            words.append({"w": t, "s": round(w.start, 3), "e": round(w.end, 3)})
json.dump(words, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print(f"{out}: {len(words)} words, audio {info.duration:.2f}s")
print(" ".join(w["w"] for w in words[:40]))
