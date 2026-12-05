#!/usr/bin/env python3
"""Offline audio analyzer for frame-accurate, beat-locked Remotion CMs.

Usage:
  .venv/Scripts/python.exe scripts/analyze-audio.py <audio_file> [--fps 60] [--out <json_path>]
"""

import argparse
import json
from pathlib import Path

import librosa
import numpy as np


def normalize_array(arr: np.ndarray) -> list[float]:
    if arr.size == 0:
        return []
    max_val = float(np.max(arr))
    if max_val <= 1e-9:
        return [0.0] * len(arr)
    return [round(float(v / max_val), 4) for v in arr]


def analyze_audio(audio_path: Path, fps: int) -> dict:
    y, sr = librosa.load(str(audio_path), sr=None, mono=True)
    duration_sec = float(librosa.get_duration(y=y, sr=sr))
    total_frames = max(1, int(round(duration_sec * fps)))

    # Separate percussive stem for tighter beat & transient tracking
    _, y_percussive = librosa.effects.hpss(y)

    tempo, beat_times = librosa.beat.beat_track(
        y=y_percussive, sr=sr, units="time"
    )
    bpm = float(np.atleast_1d(tempo)[0])

    onset_times = librosa.onset.onset_detect(
        y=y_percussive, sr=sr, units="time", backtrack=True
    )

    # Frame-aligned hop length so STFT/RMS frames map cleanly to video fps
    hop_length = max(1, int(round(sr / fps)))

    rms = librosa.feature.rms(y=y, hop_length=hop_length)[0]
    stft = np.abs(librosa.stft(y, n_fft=2048, hop_length=hop_length))
    freqs = librosa.fft_frequencies(sr=sr, n_fft=2048)

    bass_mask = freqs <= 150.0
    high_mask = freqs >= 4000.0

    bass_energy = np.mean(stft[bass_mask, :], axis=0) if np.any(bass_mask) else rms
    high_energy = np.mean(stft[high_mask, :], axis=0) if np.any(high_mask) else rms

    # Resample feature arrays to exact total_frames length
    def resample_to_frames(arr: np.ndarray) -> list[float]:
        if len(arr) == 0:
            return [0.0] * total_frames
        x_old = np.linspace(0.0, 1.0, num=len(arr))
        x_new = np.linspace(0.0, 1.0, num=total_frames)
        interp = np.interp(x_new, x_old, arr)
        return normalize_array(interp)

    beats_sec = [round(float(t), 4) for t in beat_times]
    onsets_sec = [round(float(t), 4) for t in onset_times]

    return {
        "sourceFile": audio_path.name,
        "fps": fps,
        "durationSec": round(duration_sec, 4),
        "totalFrames": total_frames,
        "bpm": round(bpm, 2),
        "beats": beats_sec,
        "beatFrames": [int(round(t * fps)) for t in beats_sec],
        "onsets": onsets_sec,
        "onsetFrames": [int(round(t * fps)) for t in onsets_sec],
        "rmsPerFrame": resample_to_frames(rms),
        "bassEnergyPerFrame": resample_to_frames(bass_energy),
        "highEnergyPerFrame": resample_to_frames(high_energy),
    }


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Extract BPM, beats, onsets, and per-frame energy for Remotion."
    )
    parser.add_argument("audio", type=Path, help="Path to audio file (.mp3/.wav)")
    parser.add_argument("--fps", type=int, default=60, help="Target video FPS (default: 60)")
    parser.add_argument(
        "--out",
        type=Path,
        default=None,
        help="Output JSON path (default: <audio_dir>/audio_analysis.json)",
    )
    args = parser.parse_args()

    if not args.audio.exists():
        raise FileNotFoundError(f"Audio file not found: {args.audio}")

    out_path = args.out or (args.audio.parent / "audio_analysis.json")
    result = analyze_audio(args.audio, args.fps)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(result, indent=2), encoding="utf-8")
    print(
        f"Analyzed {args.audio.name}: {result['bpm']} BPM, "
        f"{len(result['beats'])} beats, {result['totalFrames']} frames @ {args.fps}fps -> {out_path}"
    )


if __name__ == "__main__":
    main()
