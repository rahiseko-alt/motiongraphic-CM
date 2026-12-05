#!/usr/bin/env python3
"""Generate a warm, upbeat 120 BPM BGM track (36s) for the self-intro motion-graphics video."""

from pathlib import Path
import numpy as np
import soundfile as sf

SR = 48000
BPM = 120.0
DURATION_SEC = 36.0
TOTAL_SAMPLES = int(SR * DURATION_SEC)
BEAT_SEC = 60.0 / BPM


def add_soft_kick(buf: np.ndarray, start_sample: int) -> None:
    length = int(0.16 * SR)
    t = np.arange(length) / SR
    freq = 125.0 * np.exp(-24.0 * t) + 48.0
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    env = np.exp(-15.0 * t)
    sig = np.sin(phase) * env * 0.62
    end = min(len(buf), start_sample + length)
    buf[start_sample:end] += sig[: end - start_sample]


def add_rim_snap(buf: np.ndarray, start_sample: int, rng: np.random.Generator) -> None:
    length = int(0.09 * SR)
    t = np.arange(length) / SR
    tone = np.sin(2.0 * np.pi * 880.0 * t) * np.exp(-65.0 * t) * 0.28
    noise = np.diff(rng.normal(0.0, 1.0, length), prepend=0.0) * np.exp(-55.0 * t) * 0.14
    sig = tone + noise
    end = min(len(buf), start_sample + length)
    buf[start_sample:end] += sig[: end - start_sample]


def add_shaker(buf: np.ndarray, start_sample: int, rng: np.random.Generator, amp: float = 0.08) -> None:
    length = int(0.045 * SR)
    t = np.arange(length) / SR
    noise = np.diff(rng.normal(0.0, 1.0, length), prepend=0.0)
    sig = noise * np.exp(-85.0 * t) * amp
    end = min(len(buf), start_sample + length)
    buf[start_sample:end] += sig[: end - start_sample]


def add_warm_pluck(buf: np.ndarray, start_sample: int, freqs: list[float], dur: float = 0.45) -> None:
    length = int(dur * SR)
    t = np.arange(length) / SR
    env = np.minimum(1.0, t / 0.01) * np.exp(-6.0 * t)
    sig = np.zeros(length)
    for f in freqs:
        sig += np.sin(2.0 * np.pi * f * t) * 0.65
        sig += np.sin(2.0 * np.pi * f * 2.0 * t) * 0.12
    sig = sig / max(1, len(freqs)) * env * 0.36
    end = min(len(buf), start_sample + length)
    buf[start_sample:end] += sig[: end - start_sample]


def main() -> None:
    rng = np.random.default_rng(120)
    buf = np.zeros(TOTAL_SAMPLES, dtype=np.float64)

    total_beats = int(DURATION_SEC / BEAT_SEC)  # 72 beats @ 120 BPM
    chords = [
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [196.00, 246.94, 293.66, 329.63],  # G6
        [164.81, 196.00, 246.94, 293.66],  # Em7
        [220.00, 261.63, 329.63, 392.00],  # Am7
    ]

    for b in range(total_beats):
        s = int(round(b * BEAT_SEC * SR))
        add_soft_kick(buf, s)

        half = int(round((b + 0.5) * BEAT_SEC * SR))
        add_shaker(buf, s, rng, amp=0.05)
        add_shaker(buf, half, rng, amp=0.10)

        if b % 2 == 1:
            add_rim_snap(buf, s, rng)

        if b % 4 == 0:
            chord = chords[(b // 4) % len(chords)]
            add_warm_pluck(buf, s, chord, dur=0.55)
        elif b >= 8 and b % 4 == 2:
            chord = chords[(b // 4) % len(chords)]
            add_warm_pluck(buf, s, [chord[1], chord[2]], dur=0.28)

    fade_len = int(0.6 * SR)
    buf[-fade_len:] *= np.linspace(1.0, 0.0, fade_len)
    buf = np.tanh(buf * 0.9) * 0.85

    stereo = np.stack([buf, buf], axis=-1)
    out = Path("projects/2026-12-mei-jikoshokai/assets/bgm.wav")
    out.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(out), stereo, SR, subtype="PCM_16")
    print(f"Generated {out} ({DURATION_SEC}s @ {BPM} BPM)")


if __name__ == "__main__":
    main()
