#!/usr/bin/env python3
"""Generate 45s 126 BPM editorial electronic BGM, crisp SFX, and 60fps audio_analysis.json."""

import json
import math
import wave
from pathlib import Path
import numpy as np

SR = 48000
FPS = 60
BPM = 126.0
DURATION_SEC = 45.0
TOTAL_FRAMES = int(DURATION_SEC * FPS)  # 2700
TOTAL_SAMPLES = int(DURATION_SEC * SR)
BEAT_SEC = 60.0 / BPM


def save_wav_stereo(path: Path, left: np.ndarray, right: np.ndarray) -> None:
    peak = max(np.max(np.abs(left)), np.max(np.abs(right)), 1e-6)
    scale = min(1.0, 0.92 / peak)
    l16 = np.clip(left * scale * 32767.0, -32768, 32767).astype(np.int16)
    r16 = np.clip(right * scale * 32767.0, -32768, 32767).astype(np.int16)
    interleaved = np.empty(len(l16) * 2, dtype=np.int16)
    interleaved[0::2] = l16
    interleaved[1::2] = r16
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(interleaved.tobytes())


def add_kick(buf: np.ndarray, start: int, amp: float = 0.72) -> None:
    length = int(0.18 * SR)
    t = np.arange(length) / SR
    freq = 148.0 * np.exp(-28.0 * t) + 46.0
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    sig = (np.sin(phase) * np.exp(-13.0 * t) + np.exp(-160.0 * t) * 0.3) * amp
    end = min(len(buf), start + length)
    if end > start:
        buf[start:end] += sig[: end - start]


def add_snare_clap(buf: np.ndarray, start: int, rng: np.random.Generator, amp: float = 0.30) -> None:
    length = int(0.14 * SR)
    t = np.arange(length) / SR
    noise = rng.normal(0.0, 1.0, length)
    hp = np.diff(noise, prepend=0.0)
    env = (
        np.exp(-90.0 * t) * 0.5
        + np.exp(-85.0 * np.maximum(0.0, t - 0.011)) * 0.7
        + np.exp(-22.0 * np.maximum(0.0, t - 0.020)) * 0.85
    )
    body = np.sin(2.0 * np.pi * 190.0 * t) * np.exp(-32.0 * t) * 0.45
    sig = (np.tanh(hp * 1.3) * env + body) * amp
    end = min(len(buf), start + length)
    if end > start:
        buf[start:end] += sig[: end - start]


def add_hat(buf: np.ndarray, start: int, rng: np.random.Generator, amp: float = 0.11) -> None:
    length = int(0.045 * SR)
    t = np.arange(length) / SR
    noise = rng.normal(0.0, 1.0, length)
    hp = np.diff(noise, prepend=0.0)
    sig = hp * np.exp(-105.0 * t) * amp
    end = min(len(buf), start + length)
    if end > start:
        buf[start:end] += sig[: end - start]


def add_chord_stab(buf_l: np.ndarray, buf_r: np.ndarray, start: int, freqs: list[float], dur: float = 0.42, amp: float = 0.28) -> None:
    length = int(dur * SR)
    t = np.arange(length) / SR
    env = np.minimum(1.0, t / 0.008) * np.exp(-5.5 * t)
    sig_l = np.zeros(length)
    sig_r = np.zeros(length)
    for idx, f in enumerate(freqs):
        detune = 1.0 + (idx - 1.5) * 0.0018
        s1 = np.sin(2.0 * np.pi * f * detune * t) * 0.55 + np.sin(2.0 * np.pi * f * 2.0 * t) * 0.12
        pan = 0.5 + (idx - 1.5) * 0.14
        sig_l += s1 * (1.0 - pan)
        sig_r += s1 * pan
    sig_l = sig_l / max(1, len(freqs)) * env * amp
    sig_r = sig_r / max(1, len(freqs)) * env * amp
    end = min(len(buf_l), start + length)
    if end > start:
        buf_l[start:end] += sig_l[: end - start]
        buf_r[start:end] += sig_r[: end - start]


def add_sub_bass(buf: np.ndarray, start: int, freq: float, dur: float = 0.40, amp: float = 0.34) -> None:
    length = int(dur * SR)
    t = np.arange(length) / SR
    env = np.minimum(1.0, t / 0.006) * np.exp(-4.5 * t)
    sig = (np.sin(2.0 * np.pi * freq * t) + 0.25 * np.sin(4.0 * np.pi * freq * t)) * env * amp
    end = min(len(buf), start + length)
    if end > start:
        buf[start:end] += sig[: end - start]


def generate_sfx(out_dir: Path, rng: np.random.Generator) -> None:
    # 1. Whoosh (0.35s)
    dur_w = 0.35
    n_w = int(dur_w * SR)
    t_w = np.arange(n_w) / SR
    noise = rng.normal(0.0, 1.0, n_w)
    # Simple moving-average smoothing swept for whoosh feel
    env_w = np.sin(np.pi * t_w / dur_w) ** 1.6
    lp = np.convolve(noise, np.ones(16) / 16.0, mode="same")
    bp = np.diff(lp, prepend=0.0) * 3.5 * env_w
    save_wav_stereo(out_dir / "sfx_whoosh.wav", bp * 0.55, bp * 0.55)

    # 2. Pop (0.12s)
    dur_p = 0.12
    n_p = int(dur_p * SR)
    t_p = np.arange(n_p) / SR
    freq_p = 420.0 + 480.0 * np.exp(-38.0 * t_p)
    sig_p = np.sin(2.0 * np.pi * np.cumsum(freq_p) / SR) * np.exp(-32.0 * t_p) * 0.55
    save_wav_stereo(out_dir / "sfx_pop.wav", sig_p, sig_p)

    # 3. Shutter / Beat Hit (0.16s)
    dur_s = 0.16
    n_s = int(dur_s * SR)
    t_s = np.arange(n_s) / SR
    click = np.diff(rng.normal(0.0, 1.0, n_s), prepend=0.0) * np.exp(-75.0 * t_s) * 0.5
    thump = np.sin(2.0 * np.pi * np.cumsum(160.0 * np.exp(-35.0 * t_s) + 55.0) / SR) * np.exp(-22.0 * t_s) * 0.65
    sig_s = click + thump
    save_wav_stereo(out_dir / "sfx_shutter.wav", sig_s, sig_s)


def main() -> None:
    out_dir = Path(__file__).resolve().parent
    rng = np.random.default_rng(20261207)

    mono = np.zeros(TOTAL_SAMPLES, dtype=np.float64)
    left = np.zeros(TOTAL_SAMPLES, dtype=np.float64)
    right = np.zeros(TOTAL_SAMPLES, dtype=np.float64)

    chords = [
        ([220.00, 261.63, 329.63, 392.00, 493.88], 55.00),   # Am9 (A1)
        ([174.61, 220.00, 261.63, 329.63, 392.00], 43.65),   # Fmaj9 (F1)
        ([146.83, 174.61, 220.00, 261.63, 329.63], 73.42),   # Dm9 (D2)
        ([164.81, 220.00, 246.94, 293.66, 392.00], 41.20),   # E7sus4 (E1)
    ]

    total_beats = int(DURATION_SEC / BEAT_SEC)
    beats = []
    beat_frames = []

    for b in range(total_beats):
        t_sec = b * BEAT_SEC
        beats.append(round(t_sec, 4))
        beat_frames.append(int(round(t_sec * FPS)))

        s = int(round(t_sec * SR))
        # Kick on every beat
        kick_amp = 0.78 if (b % 4 == 0) else 0.66
        add_kick(mono, s, amp=kick_amp)

        # Snare/clap on beats 2 & 4 (b % 2 == 1)
        if b % 2 == 1:
            add_snare_clap(mono, s, rng, amp=0.30)

        # 8th & 16th hats
        half = int(round((b + 0.5) * BEAT_SEC * SR))
        add_hat(mono, half, rng, amp=0.12)
        q3 = int(round((b + 0.75) * BEAT_SEC * SR))
        if b % 2 == 1:
            add_hat(mono, q3, rng, amp=0.07)

        # Chord & bass every 4 beats (1 bar), plus syncopated stab on +1.5
        bar_idx = (b // 4) % len(chords)
        freqs, bass_f = chords[bar_idx]
        if b % 4 == 0:
            add_chord_stab(left, right, s, freqs, dur=0.72, amp=0.32)
            add_sub_bass(mono, s, bass_f, dur=0.55, amp=0.38)
        elif b % 4 == 2:
            add_sub_bass(mono, s, bass_f * 1.5, dur=0.38, amp=0.28)
            off = int(round((b + 0.5) * BEAT_SEC * SR))
            add_chord_stab(left, right, off, freqs, dur=0.30, amp=0.20)

    # Combine mono + stereo
    l_total = left + mono
    r_total = right + mono

    # Smooth fade-out on final 0.5s
    fade_samples = int(0.5 * SR)
    fade_curve = np.linspace(1.0, 0.0, fade_samples)
    l_total[-fade_samples:] *= fade_curve
    r_total[-fade_samples:] *= fade_curve

    bgm_path = out_dir / "bgm_126bpm.wav"
    save_wav_stereo(bgm_path, l_total, r_total)
    generate_sfx(out_dir, rng)

    # Compute deterministic per-frame RMS, bass, high energy for 60fps
    mix = 0.5 * (l_total + r_total)
    samples_per_frame = SR // FPS  # 800 samples/frame
    rms_list = []
    bass_list = []
    high_list = []
    for f in range(TOTAL_FRAMES):
        chunk = mix[f * samples_per_frame : (f + 1) * samples_per_frame]
        rms_val = float(np.sqrt(np.mean(chunk ** 2))) if len(chunk) else 0.0
        # Simple low/high proxy via moving avg vs diff
        low = np.convolve(chunk, np.ones(16) / 16.0, mode="same")
        bass_val = float(np.sqrt(np.mean(low ** 2))) if len(chunk) else 0.0
        high = np.diff(chunk, prepend=0.0)
        high_val = float(np.sqrt(np.mean(high ** 2))) if len(chunk) else 0.0
        rms_list.append(rms_val)
        bass_list.append(bass_val)
        high_list.append(high_val)

    def norm(arr: list[float]) -> list[float]:
        m = max(arr) if arr else 1.0
        if m <= 1e-9:
            return [0.0 for _ in arr]
        return [round(v / m, 4) for v in arr]

    analysis = {
        "sourceFile": "bgm_126bpm.wav",
        "fps": FPS,
        "durationSec": DURATION_SEC,
        "totalFrames": TOTAL_FRAMES,
        "bpm": BPM,
        "beats": beats,
        "beatFrames": beat_frames,
        "onsets": beats,
        "onsetFrames": beat_frames,
        "rmsPerFrame": norm(rms_list),
        "bassEnergyPerFrame": norm(bass_list),
        "highEnergyPerFrame": norm(high_list),
    }
    with open(out_dir / "audio_analysis.json", "w", encoding="utf-8") as fp:
        json.dump(analysis, fp, indent=2)

    print(f"Generated {bgm_path.name}, SFX, and audio_analysis.json ({len(beat_frames)} beats)")


if __name__ == "__main__":
    main()
