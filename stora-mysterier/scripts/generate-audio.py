#!/usr/bin/env python3
"""Synthesize the pilot-case voicemail clue as a small mono WAV."""

import math
import struct
import wave
from pathlib import Path

RATE = 22050
OUT = Path(__file__).resolve().parents[1] / "public" / "audio" / "rostbrevlada-bryggan.wav"


def silence(seconds: float) -> list[float]:
    return [0.0] * int(RATE * seconds)


def tone(freq: float, seconds: float, volume: float = 0.28) -> list[float]:
    n = int(RATE * seconds)
    samples = []
    for i in range(n):
        env = 1.0
        attack = int(RATE * 0.008)
        release = int(RATE * 0.012)
        if i < attack:
            env = i / attack
        elif i > n - release:
            env = max(0.0, (n - i) / release)
        samples.append(volume * env * math.sin(2 * math.pi * freq * i / RATE))
    return samples


def noise_burst(seconds: float, volume: float = 0.04) -> list[float]:
    # Deterministic "tape hiss" so the file is stable across machines.
    n = int(RATE * seconds)
    samples = []
    state = 2147483647
    for i in range(n):
        state = (1103515245 * state + 12345) & 0x7FFFFFFF
        white = (state / 0x7FFFFFFF) * 2 - 1
        env = 0.55 + 0.45 * math.sin(2 * math.pi * 0.7 * i / RATE)
        samples.append(volume * env * white)
    return samples


def foghorn(seconds: float = 1.4) -> list[float]:
    n = int(RATE * seconds)
    samples = []
    for i in range(n):
        t = i / RATE
        env = min(1.0, t / 0.08) * min(1.0, (seconds - t) / 0.18)
        wave_a = math.sin(2 * math.pi * 92 * t)
        wave_b = 0.35 * math.sin(2 * math.pi * 184 * t)
        samples.append(0.22 * env * (wave_a + wave_b))
    return samples


MORSE = {
    "K": "-.-",
    "V": "...-",
    "A": ".-",
    "R": ".-.",
    "2": "..---",
    "1": ".----",
    "4": "....-",
    "8": "---..",
    " ": " ",
}


def morse(message: str, dit: float = 0.09) -> list[float]:
    out: list[float] = []
    for ch in message:
        pattern = MORSE[ch]
        if pattern == " ":
            out.extend(silence(dit * 4))
            continue
        for symbol in pattern:
            out.extend(tone(740, dit * (3 if symbol == "-" else 1), 0.32))
            out.extend(silence(dit))
        out.extend(silence(dit * 2))
    return out


def write_wav(path: Path, samples: list[float]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    clipped = [max(-1.0, min(1.0, s)) for s in samples]
    with wave.open(str(path), "w") as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(RATE)
        frames = b"".join(struct.pack("<h", int(s * 32767)) for s in clipped)
        wav.writeframes(frames)


def main() -> None:
    samples: list[float] = []
    samples.extend(noise_burst(0.35))
    # Voicemail handshake beeps
    samples.extend(tone(880, 0.18, 0.3))
    samples.extend(silence(0.08))
    samples.extend(tone(880, 0.18, 0.3))
    samples.extend(silence(0.22))
    samples.extend(foghorn(1.15))
    samples.extend(silence(0.25))
    samples.extend(noise_burst(0.2, 0.03))
    # Engineer leaves the departure delay in Morse: KVAR 2148
    samples.extend(morse("KVAR 2148"))
    samples.extend(silence(0.2))
    samples.extend(tone(620, 0.35, 0.22))
    samples.extend(noise_burst(0.4, 0.025))
    write_wav(OUT, samples)
    print(f"wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    import sys, subprocess
    if "--cards" in sys.argv:
        py = "/tmp/tts-venv/bin/python" if Path("/tmp/tts-venv/bin/python").exists() else sys.executable
        subprocess.run([py, str(Path(__file__).resolve().parent / "generate-card-audio.py")], check=True)
    else:
        main()
