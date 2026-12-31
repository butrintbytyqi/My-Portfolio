"""Records the lines in src/data/guide.js as public/guide/<id>.mp3.

Uses Kokoro, an open source voice model (Apache 2.0) that runs on this computer.

    pip install kokoro-onnx
    # From https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
    # download kokoro-v1.0.onnx and voices-v1.0.bin, then, with ffmpeg and node installed:
    python scripts/guide-voice.py path/to/kokoro-v1.0.onnx path/to/voices-v1.0.bin

Also writes src/data/guideVoice.json: each recording's length in seconds, and how loud
it is over time (20 digits a second, 0 to 9), which moves Pika's mouth.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from kokoro_onnx import Kokoro

# A warm British storyteller: Kokoro's own "george", deepened with some of its "lewis".
VOICES = {"bm_george": 0.6, "bm_lewis": 0.4}
LANGUAGE = "en-gb"
SPEED = 0.98
# A little more chest, and the faint echo of a small room.
SOUND = "bass=g=3:f=140,aecho=0.95:0.7:31|53:0.09|0.05,alimiter=limit=0.9"
RATE = 20  # loudness values per second

# How to say names the model gets wrong, as (its phonemes, ours).
NAMES = [
    ("bjˈuːtɹɪnts", "buːtɹˈiːnts"),
    ("bjˈuːtɹɪnt", "buːtɹˈiːnt"),
    ("dˈəʊə", "dˈiː ˈəʊ ˈeɪ"),
    ("mˈɜːkə", "mɜːkˈɔː"),
    ("lˈɔɪəz", "lˈɔːjəz"),
]

root = Path(__file__).resolve().parent.parent
out = root / "public" / "guide"
out.mkdir(exist_ok=True)
module = (root / "src" / "data" / "guide.js").as_uri()
lines = json.loads(
    subprocess.check_output(
        ["node", "--input-type=module", "-e",
         f"import {{ allLines }} from '{module}'; console.log(JSON.stringify(allLines))"]
    )
)

kokoro = Kokoro(sys.argv[1], sys.argv[2])
voice = sum(kokoro.get_voice_style(name) * share for name, share in VOICES.items())
voices = {}
for line in lines:
    text = line["text"].replace("’", "'").replace("“", "").replace("”", "")
    phonemes = kokoro.tokenizer.phonemize(text, LANGUAGE)
    for wrong, right in NAMES:
        phonemes = phonemes.replace(wrong, right)
    audio, rate = kokoro.create(phonemes, voice=voice, speed=SPEED, is_phonemes=True)

    # Trim the silence around the speech, and fade out so the end does not click.
    loud = np.flatnonzero(np.abs(audio) > 0.02)
    audio = audio[max(loud[0] - rate // 50, 0) : loud[-1] + rate // 12].copy()
    fade = rate // 12
    audio[-fade:] *= np.linspace(1, 0, fade)
    audio = audio * (0.85 / np.abs(audio).max())

    frames = np.array_split(audio, int(np.ceil(len(audio) / rate * RATE)))
    level = np.array([np.sqrt(np.mean(frame**2)) for frame in frames])
    level = np.clip(level / np.percentile(level, 95), 0, 1)
    voices[line["id"]] = {
        "seconds": round(len(audio) / rate, 2),
        "loudness": "".join(str(int(round(value * 9))) for value in level),
    }
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(rate), "-ac", "1",
         "-i", "-", "-af", SOUND, "-b:a", "56k", str(out / f"{line['id']}.mp3")],
        input=audio.astype("<f4").tobytes(), check=True,
    )
    print(f"{line['id']}: {voices[line['id']]['seconds']} s")

for old in out.glob("*.mp3"):
    if old.stem not in voices:
        old.unlink()
(root / "src" / "data" / "guideVoice.json").write_text(json.dumps(voices, indent=1) + "\n")
