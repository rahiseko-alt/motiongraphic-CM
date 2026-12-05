import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';

export const Scene01Intro: React.FC<{ title?: string; subtitle?: string }> = ({
  title = 'Think in Motion.',
  subtitle = '60fps · Beat-Locked · Zero Footage',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const subtitleProgress = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  const titleY = interpolate(titleProgress, [0, 1], [48, 0]);
  const subtitleY = interpolate(subtitleProgress, [0, 1], [24, 0]);

  return (
    <AbsoluteFill className="bg-neutral-950 text-white flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(59, 130, 246, 0.35), transparent 60%)',
        }}
      />
      <div className="relative z-10 flex flex-col items-center text-center px-16">
        <h1
          className="text-8xl font-extrabold tracking-tight"
          style={{
            opacity: titleProgress,
            transform: `translateY(${titleY}px)`,
          }}
        >
          {title}
        </h1>
        <p
          className="mt-6 text-3xl font-medium text-neutral-300 tracking-wide"
          style={{
            opacity: subtitleProgress,
            transform: `translateY(${subtitleY}px)`,
          }}
        >
          {subtitle}
        </p>
      </div>
    </AbsoluteFill>
  );
};
