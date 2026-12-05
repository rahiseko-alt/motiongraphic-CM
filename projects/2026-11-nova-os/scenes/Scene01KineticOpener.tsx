import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import { useBeatSync, type AudioAnalysis } from '../../../src/shared/motion/useBeatSync';
import rawAnalysis from '../assets/audio_analysis.json';

const analysis = rawAnalysis as AudioAnalysis;

interface KineticCue {
  startFrame: number;
  endFrame: number;
  text: string;
  invert?: boolean;
  sizeClass?: string;
  zoomThrough?: boolean;
}

// 128 BPM = ~28.125 frames/beat. Cues are locked to beats & half-beats inside 0..300.
const CUES: KineticCue[] = [
  { startFrame: 0, endFrame: 28, text: 'Meet', invert: false, sizeClass: 'text-[140px]' },
  { startFrame: 28, endFrame: 42, text: 'the', invert: true, sizeClass: 'text-[120px]' },
  { startFrame: 42, endFrame: 56, text: 'new', invert: false, sizeClass: 'text-[140px]' },
  { startFrame: 56, endFrame: 84, text: 'way', invert: false, sizeClass: 'text-[160px]' },
  { startFrame: 84, endFrame: 98, text: 'to', invert: true, sizeClass: 'text-[120px]' },
  { startFrame: 98, endFrame: 140, text: 'create.', invert: false, sizeClass: 'text-[168px]' },
  { startFrame: 140, endFrame: 168, text: '3', invert: true, sizeClass: 'text-[240px]', zoomThrough: true },
  { startFrame: 168, endFrame: 196, text: '2', invert: false, sizeClass: 'text-[240px]', zoomThrough: true },
  { startFrame: 196, endFrame: 225, text: '1', invert: true, sizeClass: 'text-[240px]', zoomThrough: true },
  { startFrame: 225, endFrame: 300, text: 'NOVA', invert: false, sizeClass: 'text-[210px]' },
];

export const Scene01KineticOpener: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { beatPulse } = useBeatSync(analysis);

  const activeCue =
    CUES.find((c) => frame >= c.startFrame && frame < c.endFrame) ?? CUES[CUES.length - 1];

  const localFrame = Math.max(0, frame - activeCue.startFrame);
  const cueDuration = activeCue.endFrame - activeCue.startFrame;

  const enter = spring({
    frame: localFrame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const baseScale = interpolate(enter, [0, 1], [0.84, 1]);
  const zoomOutScale = activeCue.zoomThrough
    ? interpolate(localFrame, [cueDuration - 8, cueDuration], [1, 3.2], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  const scale = baseScale * zoomOutScale * (1 + beatPulse * 0.035);
  const translateY = interpolate(enter, [0, 1], [28, 0]);

  const bgClass = activeCue.invert ? 'bg-white text-neutral-950' : 'bg-neutral-950 text-white';

  return (
    <AbsoluteFill
      className={`${bgClass} flex items-center justify-center overflow-hidden select-none`}
    >
      <div
        className="font-extrabold tracking-tighter leading-none text-center px-12"
        style={{
          transform: `translateY(${translateY}px) scale(${scale})`,
          opacity: enter,
        }}
      >
        <span className={activeCue.sizeClass ?? 'text-[140px]'}>{activeCue.text}</span>
      </div>

      {/* Subtle corner frame index indicator for editorial precision */}
      <div
        className={`absolute bottom-10 right-12 text-xs font-semibold tracking-[0.25em] uppercase opacity-40 ${
          activeCue.invert ? 'text-neutral-900' : 'text-neutral-300'
        }`}
        style={{ fontVariantNumeric: 'tabular-nums' }}
      >
        01 / KINETIC · 128 BPM
      </div>
    </AbsoluteFill>
  );
};
