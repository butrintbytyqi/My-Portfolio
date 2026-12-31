"""Records the lines in src/data/guide.js as public/guide/<id>-<hash>.mp3.

Uses Kokoro, an open source voice model (Apache 2.0) that runs on this computer, and a
small speech recognition model that listens to each recording to time its words.

    pip install kokoro-onnx sherpa-onnx
    # From https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
    # download kokoro-v1.0.onnx and voices-v1.0.bin. From
    # https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models download and unpack
    # sherpa-onnx-zipformer-small-en-2023-06-26. Then, with ffmpeg and node installed:
    python scripts/guide-voice.py kokoro-v1.0.onnx voices-v1.0.bin path/to/unpacked-folder

Also writes src/data/guideVoice.json: each recording's file, text, length in seconds, when
each word starts, and how loud it is over time (20 digits a second, 0 to 9), which moves
Pika's mouth.
"""
import difflib
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
import sherpa_onnx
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
listener_files = {
    part: str(Path(sys.argv[3]) / f"{part}-epoch-99-avg-1.onnx") for part in ("encoder", "decoder", "joiner")
}
listener = sherpa_onnx.OfflineRecognizer.from_transducer(
    **listener_files, tokens=str(Path(sys.argv[3]) / "tokens.txt"), num_threads=4
)


def hear(path, words, seconds):
    """When each word starts in the recording, found by listening to it."""
    pcm = subprocess.check_output(
        ["ffmpeg", "-loglevel", "error", "-i", str(path), "-f", "f32le", "-ar", "16000", "-ac", "1", "-"]
    )
    stream = listener.create_stream()
    stream.accept_waveform(16000, np.frombuffer(pcm, np.float32))
    listener.decode_stream(stream)
    heard = [
        (letter, time)
        for token, time in zip(stream.result.tokens, stream.result.timestamps)
        for letter in re.sub(r"[^a-z0-9]", "", token.lower())
    ]
    letters = [(letter, i) for i, word in enumerate(words) for letter in re.sub(r"[^a-z0-9]", "", word.lower())]
    match = difflib.SequenceMatcher(
        None, [letter for letter, _ in letters], [letter for letter, _ in heard], autojunk=False
    )
    known = {0: 0.0}  # letter number: time
    for a, b, size in match.get_matching_blocks():
        for i in range(size if size > 1 else 0):
            known.setdefault(a + i, heard[b + i][1])
    # Letters it heard differently (names, numbers) are spread evenly between known ones.
    times = np.interp(range(len(letters)), sorted(known), [known[i] for i in sorted(known)])
    starts = [None] * len(words)
    for (_, word), time in zip(letters, np.maximum.accumulate(times)):
        if starts[word] is None:
            starts[word] = round(float(min(time, seconds)), 2)
    share = sum(size for _, _, size in match.get_matching_blocks()) / len(letters)
    return starts, share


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
    seconds = round(len(audio) / rate, 2)
    draft = out / "draft.mp3"
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(rate), "-ac", "1",
         "-i", "-", "-af", SOUND, "-b:a", "56k", str(draft)],
        input=audio.astype("<f4").tobytes(), check=True,
    )
    # The name changes with the recording, so no browser plays an old one next to new captions.
    name = f"{line['id']}-{hashlib.sha256(draft.read_bytes()).hexdigest()[:8]}.mp3"
    draft.rename(out / name)
    starts, share = hear(out / name, line["text"].split(" "), seconds)
    voices[line["id"]] = {
        "file": name,
        "text": line["text"],
        "seconds": seconds,
        "words": starts,
        "loudness": "".join(str(int(round(value * 9))) for value in level),
    }
    print(f"{line['id']}: {seconds} s, {share:.0%} of the letters heard as written")

for old in out.glob("*.mp3"):
    if old.name not in {entry["file"] for entry in voices.values()}:
        old.unlink()
(root / "src" / "data" / "guideVoice.json").write_text(json.dumps(voices, indent=1, ensure_ascii=False) + "\n")
