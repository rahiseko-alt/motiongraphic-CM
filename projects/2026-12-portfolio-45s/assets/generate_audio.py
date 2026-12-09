#!/usr/bin/env python3
"""Generate 28s 126 BPM commercial-loudness editorial electronic BGM, crisp SFX, and 60fps audio_analysis.json."""

import json
import wave
from pathlib import Path
import numpy as np

SR = 48000
FPS = 60
BPM = 126.0
DURATION_SEC = 48.0
TOTAL_FRAMES = int(DURATION_SEC * FPS)  # 2880
TOTAL_SAMPLES = int(DURATION_SEC * SR)
BEAT_SEC = 60.0 / BPM


def master_and_save_wav(path: Path, left: np.ndarray, right: np.ndarray, drive: float = 2.2, ceiling: float = 0.90) -> None:
    # Soft-clipping bus saturation/compression for commercial SNS loudness without clipping
    l_comp = np.tanh(left * drive) / np.tanh(drive)
    r_comp = np.tanh(right * drive) / np.tanh(drive)
    peak = max(np.max(np.abs(l_comp)), np.max(np.abs(r_comp)), 1e-6)
    scale = ceiling / peak
    l16 = np.clip(l_comp * scale * 32767.0, -32768, 32767).astype(np.int16)
    r16 = np.clip(r_comp * scale * 32767.0, -32768, 32767).astype(np.int16)
    interleaved = np.empty(len(l16) * 2, dtype=np.int16)
    interleaved[0::2] = l16
    interleaved[1::2] = r16
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(interleaved.tobytes())


def add_kick(buf: np.ndarray, start: int, amp: float = 0.85) -> None:
    length = int(0.19 * SR)
    t = np.arange(length) / SR
    freq = 155.0 * np.exp(-26.0 * t) + 48.0
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    sig = (np.sin(phase) * np.exp(-11.5 * t) + np.exp(-150.0 * t) * 0.35) * amp
    end = min(len(buf), start + length)
    if end > start:
        buf[start:end] += sig[: end - start]


def add_snare_clap(buf: np.ndarray, start: int, rng: np.random.Generator, amp: float = 0.38) -> None:
    length = int(0.15 * SR)
    t = np.arange(length) / SR
    noise = rng.normal(0.0, 1.0, length)
    hp = np.diff(noise, prepend=0.0)
    env = (
        np.exp(-85.0 * t) * 0.5
        + np.exp(-80.0 * np.maximum(0.0, t - 0.010)) * 0.75
        + np.exp(-20.0 * np.maximum(0.0, t - 0.019)) * 0.90
    )
    body = np.sin(2.0 * np.pi * 195.0 * t) * np.exp(-28.0 * t) * 0.50
    sig = (np.tanh(hp * 1.4) * env + body) * amp
    end = min(len(buf), start + length)
    if end > start:
        buf[start:end] += sig[: end - start]


def add_hat(buf: np.ndarray, start: int, rng: np.random.Generator, amp: float = 0.14) -> None:
    length = int(0.048 * SR)
    t = np.arange(length) / SR
    noise = rng.normal(0.0, 1.0, length)
    hp = np.diff(noise, prepend=0.0)
    sig = hp * np.exp(-95.0 * t) * amp
    end = min(len(buf), start + length)
    if end > start:
        buf[start:end] += sig[: end - start]


def add_warm_pad(buf_l: np.ndarray, buf_r: np.ndarray, start: int, freqs: list[float], dur: float, amp: float = 0.34) -> None:
    length = int(dur * SR)
    t = np.arange(length) / SR
    env = np.minimum(1.0, t / 0.025) * np.minimum(1.0, np.maximum(0.0, (dur - t) / 0.06))
    sig_l = np.zeros(length)
    sig_r = np.zeros(length)
    for idx, f in enumerate(freqs):
        detune = 1.0 + (idx - 1.5) * 0.0022
        s1 = np.sin(2.0 * np.pi * f * detune * t) * 0.58 + np.sin(2.0 * np.pi * f * 2.0 * t) * 0.14
        pan = 0.5 + (idx - 1.5) * 0.16
        sig_l += s1 * (1.0 - pan)
        sig_r += s1 * pan
    sig_l = sig_l / max(1, len(freqs)) * env * amp
    sig_r = sig_r / max(1, len(freqs)) * env * amp
    end = min(len(buf_l), start + length)
    if end > start:
        buf_l[start:end] += sig_l[: end - start]
        buf_r[start:end] += sig_r[: end - start]


def add_sub_bass(buf: np.ndarray, start: int, freq: float, dur: float = 0.45, amp: float = 0.48) -> None:
    length = int(dur * SR)
    t = np.arange(length) / SR
    env = np.minimum(1.0, t / 0.006) * np.exp(-3.2 * t)
    sig = (np.sin(2.0 * np.pi * freq * t) + 0.30 * np.sin(4.0 * np.pi * freq * t)) * env * amp
    end = min(len(buf), start + length)
    if end > start:
        buf[start:end] += sig[: end - start]


def generate_sfx(out_dir: Path, rng: np.random.Generator) -> None:
    # 1. Whoosh (0.30s)
    dur_w = 0.30
    n_w = int(dur_w * SR)
    t_w = np.arange(n_w) / SR
    noise = rng.normal(0.0, 1.0, n_w)
    env_w = np.sin(np.pi * t_w / dur_w) ** 1.4
    lp = np.convolve(noise, np.ones(14) / 14.0, mode="same")
    bp = np.diff(lp, prepend=0.0) * 4.2 * env_w
    master_and_save_wav(out_dir / "sfx_whoosh.wav", bp, bp, drive=1.5, ceiling=0.85)

    # 2. Pop (0.11s)
    dur_p = 0.11
    n_p = int(dur_p * SR)
    t_p = np.arange(n_p) / SR
    freq_p = 440.0 + 460.0 * np.exp(-38.0 * t_p)
    sig_p = np.sin(2.0 * np.pi * np.cumsum(freq_p) / SR) * np.exp(-30.0 * t_p)
    master_and_save_wav(out_dir / "sfx_pop.wav", sig_p, sig_p, drive=1.4, ceiling=0.82)

    # 3. Shutter / Beat Impact (0.15s)
    dur_s = 0.15
    n_s = int(dur_s * SR)
    t_s = np.arange(n_s) / SR
    click = np.diff(rng.normal(0.0, 1.0, n_s), prepend=0.0) * np.exp(-70.0 * t_s) * 0.55
    thump = np.sin(2.0 * np.pi * np.cumsum(175.0 * np.exp(-32.0 * t_s) + 52.0) / SR) * np.exp(-19.0 * t_s) * 0.78
    sig_s = click + thump
    master_and_save_wav(out_dir / "sfx_shutter.wav", sig_s, sig_s, drive=1.8, ceiling=0.88)


def main() -> None:
    out_dir = Path(__file__).resolve().parent
    rng = np.random.default_rng(20261207)

    mono = np.zeros(TOTAL_SAMPLES, dtype=np.float64)
    left = np.zeros(TOTAL_SAMPLES, dtype=np.float64)
    right = np.zeros(TOTAL_SAMPLES, dtype=np.float64)

    chords = [
        ([220.00, 261.63, 329.63, 392.00, 493.88], 55.00),   # Am9
        ([174.61, 220.00, 261.63, 329.63, 392.00], 43.65),   # Fmaj9
        ([146.83, 174.61, 220.00, 261.63, 329.63], 73.42),   # Dm9
        ([164.81, 220.00, 246.94, 293.66, 392.00], 41.20),   # E7sus4
    ]

    total_beats = int(DURATION_SEC / BEAT_SEC)
    beats = []
    beat_frames = []

    for b in range(total_beats):
        t_sec = b * BEAT_SEC
        beats.append(round(t_sec, 4))
        beat_frames.append(int(round(t_sec * FPS)))

        s = int(round(t_sec * SR))
        kick_amp = 0.90 if (b % 4 == 0) else 0.76
        add_kick(mono, s, amp=kick_amp)

        if b % 2 == 1:
            add_snare_clap(mono, s, rng, amp=0.38)

        half = int(round((b + 0.5) * BEAT_SEC * SR))
        add_hat(mono, half, rng, amp=0.14)
        q3 = int(round((b + 0.75) * BEAT_SEC * SR))
        if b % 2 == 1:
            add_hat(mono, q3, rng, amp=0.09)

        bar_idx = (b // 4) % len(chords)
        freqs, bass_f = chords[bar_idx]
        if b % 4 == 0:
            add_warm_pad(left, right, s, freqs, dur=BEAT_SEC * 3.9, amp=0.38)
            add_sub_bass(mono, s, bass_f, dur=BEAT_SEC * 1.9, amp=0.52)
        elif b % 4 == 2:
            add_sub_bass(mono, s, bass_f * 1.5, dur=BEAT_SEC * 1.8, amp=0.42)

    l_total = left + mono
    r_total = right + mono

    fade_samples = int(0.45 * SR)
    fade_curve = np.linspace(1.0, 0.0, fade_samples)
    l_total[-fade_samples:] *= fade_curve
    r_total[-fade_samples:] *= fade_curve

    bgm_path = out_dir / "bgm_126bpm.wav"
    master_and_save_wav(bgm_path, l_total, r_total, drive=2.6, ceiling=0.90)
    generate_sfx(out_dir, rng)

    # Measure mastered BGM loudness
    with wave.open(str(bgm_path), "rb") as wf:
        mdata = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
    m_rms = float(np.sqrt(np.mean(mdata ** 2)))
    print(f"Mastered BGM RMS: {20*np.log10(max(m_rms,1e-6)):.1f} dBFS")

    mix = 0.5 * (l_total + r_total)
    samples_per_frame = SR // FPS
    rms_list, bass_list, high_list = [], [], []
    for f in range(TOTAL_FRAMES):
        chunk = mix[f * samples_per_frame : (f + 1) * samples_per_frame]
        rms_list.append(float(np.sqrt(np.mean(chunk ** 2))) if len(chunk) else 0.0)
        low = np.convolve(chunk, np.ones(16) / 16.0, mode="same")
        bass_list.append(float(np.sqrt(np.mean(low ** 2))) if len(chunk) else 0.0)
        high = np.diff(chunk, prepend=0.0)
        high_list.append(float(np.sqrt(np.mean(high ** 2))) if len(chunk) else 0.0)

    def norm(arr: list[float]) -> list[float]:
        m = max(arr) if arr else 1.0
        return [round(v / m, 4) for v in arr] if m > 1e-9 else [0.0 for _ in arr]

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

    print(f"Generated 28s {bgm_path.name}, SFX, and audio_analysis.json ({len(beat_frames)} beats)")


if __name__ == "__main__":
    main()
