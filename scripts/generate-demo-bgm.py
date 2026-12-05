#!/usr/bin/env python3
"""Generate a clean, punchy 128 BPM electronic percussive BGM track (15s) for CM prototyping."""

from pathlib import Path
import numpy as np
import soundfile as sf

SR = 48000
BPM = 128.0
DURATION_SEC = 15.0
TOTAL_SAMPLES = int(SR * DURATION_SEC)
BEAT_SEC = 60.0 / BPM


def add_kick(buf: np.ndarray, start_sample: int) -> None:
    length = int(0.18 * SR)
    t = np.arange(length) / SR
    freq = 150.0 * np.exp(-26.0 * t) + 46.0
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    env = np.exp(-14.0 * t)
    click = np.exp(-160.0 * t) * 0.35
    sig = (np.sin(phase) * env + click) * 0.75
    end = min(len(buf), start_sample + length)
    buf[start_sample:end] += sig[: end - start_sample]


def add_clap(buf: np.ndarray, start_sample: int, rng: np.random.Generator) -> None:
    length = int(0.14 * SR)
    t = np.arange(length) / SR
    noise = rng.normal(0.0, 1.0, length)
    # Multi-burst clap envelope
    env = (
        np.exp(-90.0 * t) * 0.5
        + np.exp(-90.0 * np.maximum(0.0, t - 0.012)) * 0.7
        + np.exp(-24.0 * np.maximum(0.0, t - 0.022)) * 0.9
    )
    # Simple high-pass feel via diff
    hp = np.diff(noise, prepend=0.0)
    sig = np.tanh(hp * 1.4) * env * 0.32
    end = min(len(buf), start_sample + length)
    buf[start_sample:end] += sig[: end - start_sample]


def add_hat(buf: np.ndarray, start_sample: int, rng: np.random.Generator, amp: float = 0.14) -> None:
    length = int(0.05 * SR)
    t = np.arange(length) / SR
    noise = rng.normal(0.0, 1.0, length)
    hp = np.diff(noise, prepend=0.0)
    sig = hp * np.exp(-95.0 * t) * amp
    end = min(len(buf), start_sample + length)
    buf[start_sample:end] += sig[: end - start_sample]


def add_synth_stab(buf: np.ndarray, start_sample: int, freqs: list[float], dur: float = 0.35) -> None:
    length = int(dur * SR)
    t = np.arange(length) / SR
    env = np.minimum(1.0, t / 0.008) * np.exp(-7.5 * t)
    sig = np.zeros(length)
    for f in freqs:
        sig += np.sin(2.0 * np.pi * f * t) * 0.5
        sig += np.sin(2.0 * np.pi * f * 2.0 * t) * 0.15
    sig = sig / max(1, len(freqs)) * env * 0.42
    end = min(len(buf), start_sample + length)
    buf[start_sample:end] += sig[: end - start_sample]


def main() -> None:
    rng = np.random.default_rng(42)
    buf = np.zeros(TOTAL_SAMPLES, dtype=np.float64)

    total_beats = int(DURATION_SEC / BEAT_SEC)
    chord_a = [220.0, 261.63, 329.63, 392.0]   # Am7
    chord_b = [174.61, 220.0, 261.63, 349.23]  # Fmaj7

    for b in range(total_beats):
        s = int(round(b * BEAT_SEC * SR))
        add_kick(buf, s)

        # Off-beat hi-hats
        half = int(round((b + 0.5) * BEAT_SEC * SR))
        add_hat(buf, s, rng, amp=0.08)
        add_hat(buf, half, rng, amp=0.16)

        # Clap on 2 and 4
        if b % 2 == 1:
            add_clap(buf, s, rng)

        # Synth stabs every 4 beats, more energetic in second half
        if b % 4 == 0:
            chord = chord_a if (b // 4) % 2 == 0 else chord_b
            add_synth_stab(buf, s, chord, dur=0.45)
        elif b >= 16 and b % 4 == 2:
            add_synth_stab(buf, s, chord_b, dur=0.22)

    # Soft limiter & fade-out tail
    fade_len = int(0.4 * SR)
    buf[-fade_len:] *= np.linspace(1.0, 0.0, fade_len)
    buf = np.tanh(buf * 0.95) * 0.88

    stereo = np.stack([buf, buf], axis=-1)
    out = Path("projects/2026-11-nova-os/assets/bgm.wav")
    out.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(out), stereo, SR, subtype="PCM_16")
    print(f"Generated {out} ({DURATION_SEC}s @ {BPM} BPM)")


if __name__ == "__main__":
    main()
