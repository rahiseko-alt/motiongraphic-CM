import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface AudioAnalysis {
  sourceFile: string;
  fps: number;
  durationSec: number;
  totalFrames: number;
  bpm: number;
  beats: number[];
  beatFrames: number[];
  onsets: number[];
  onsetFrames: number[];
  rmsPerFrame: number[];
  bassEnergyPerFrame: number[];
  highEnergyPerFrame: number[];
}

export interface BeatSyncState {
  /** Index of the most recent beat (0-based), or -1 before first beat */
  beatIndex: number;
  /** Frames elapsed since the most recent beat */
  framesSinceBeat: number;
  /** Spring-driven 1 -> 0 pulse triggered on each beat */
  beatPulse: number;
  /** Normalized [0, 1] overall RMS energy at the current frame */
  rmsEnergy: number;
  /** Normalized [0, 1] sub/bass energy (<=150Hz) at the current frame */
  bassEnergy: number;
  /** Normalized [0, 1] high-frequency energy (>=4kHz) at the current frame */
  highEnergy: number;
}

/**
 * Deterministic beat-sync hook driven by offline `audio_analysis.json`.
 * Pass `globalOffsetFrames` when called inside a `<Sequence from={...}>` so
 * beat detection stays frame-accurately locked to the master audio track.
 */
export function useBeatSync(analysis?: AudioAnalysis, globalOffsetFrames = 0): BeatSyncState {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = localFrame + globalOffsetFrames;

  if (!analysis) {
    return {
      beatIndex: -1,
      framesSinceBeat: 0,
      beatPulse: 0,
      rmsEnergy: 0,
      bassEnergy: 0,
      highEnergy: 0,
    };
  }

  let beatIndex = -1;
  for (let i = 0; i < analysis.beatFrames.length; i++) {
    if (analysis.beatFrames[i] <= frame) {
      beatIndex = i;
    } else {
      break;
    }
  }

  const activeBeatFrame = beatIndex >= 0 ? analysis.beatFrames[beatIndex] : 0;
  const framesSinceBeat = Math.max(0, frame - activeBeatFrame);

  const beatPulse =
    beatIndex >= 0
      ? 1 -
        spring({
          frame: framesSinceBeat,
          fps,
          config: { damping: 14, stiffness: 220, mass: 0.6 },
        })
      : 0;

  const clampedFrame = Math.min(
    Math.max(0, frame),
    Math.max(0, analysis.rmsPerFrame.length - 1)
  );

  return {
    beatIndex,
    framesSinceBeat,
    beatPulse: Math.max(0, Math.min(1, beatPulse)),
    rmsEnergy: analysis.rmsPerFrame[clampedFrame] ?? 0,
    bassEnergy: analysis.bassEnergyPerFrame[clampedFrame] ?? 0,
    highEnergy: analysis.highEnergyPerFrame[clampedFrame] ?? 0,
  };
}
