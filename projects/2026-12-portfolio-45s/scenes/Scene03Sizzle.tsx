import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_SANS, MEDIA, TIMELINE } from '../assets/assets';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/**
 * Scene 03 — Food & Beverage Sizzle CM (C5 Matcha, 252f = 4.2s).
 * Bespoke vertical Japanese editorial typography placed in the dark slate negative space
 * at the upper-left, completely clear of the bright bamboo whisk and hand. Two-beat reveal.
 */
export const Scene03Sizzle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b1 = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 24, stiffness: 120, mass: 0.9 } });
  const b2 = spring({ frame: Math.max(0, frame - 66), fps, config: { damping: 24, stiffness: 120, mass: 0.9 } });
  const op1 = interpolate(frame, [14, 34], [0, 1], clamp);
  const op2 = interpolate(frame, [66, 88], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: '#120D0A', overflow: 'hidden' }}>
      <OffthreadVideo
        src={MEDIA.clipMatcha}
        startFrom={TIMELINE.scene03Sizzle.startFrom}
        muted
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />

      {/* Soft upper-left slate scrim so vertical white type reads cleanly over steam */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 680px 760px at 18% 20%, rgba(12,10,8,0.68) 0%, rgba(12,10,8,0.22) 55%, rgba(12,10,8,0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Upper-left vertical editorial lockup (zero overlap with whisk/hand) */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 84,
          display: 'flex',
          flexDirection: 'row-reverse',
          alignItems: 'flex-start',
          gap: 32,
          writingMode: 'vertical-rl',
          fontFamily: FONT_SANS,
          color: '#FFFDF8',
          textShadow: '0 6px 28px rgba(0,0,0,0.85)',
        }}
      >
        <div
          style={{
            fontSize: 88,
            fontWeight: 900,
            letterSpacing: '0.12em',
            lineHeight: 1.15,
            opacity: op1,
            transform: `translateY(${interpolate(b1, [0, 1], [30, 0])}px)`,
          }}
        >
          一服の静寂
        </div>
        <div
          style={{
            marginTop: 72,
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: '0.12em',
            lineHeight: 1.15,
            color: '#F2C27B',
            opacity: op2,
            transform: `translateY(${interpolate(b2, [0, 1], [30, 0])}px)`,
          }}
        >
          記憶に溶ける
        </div>
      </div>
    </AbsoluteFill>
  );
};
