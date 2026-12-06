import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import clip01 from '../assets/clip01_liveaction_lipsync.mp4';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';

const SUBTITLES: Array<{ start: number; end: number; text: string }> = [
  { start: 8, end: 115, text: 'こんにちは、きょうは、' },
  { start: 115, end: 345, text: 'あたらしい動画のテストをしています。' },
];

export const Scene01LiveAction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeProgress = spring({
    frame: frame - 6,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const activeSub = SUBTITLES.find((s) => frame >= s.start && frame < s.end);
  const subOpacity = activeSub
    ? interpolate(
        frame,
        [activeSub.start, activeSub.start + 8, activeSub.end - 8, activeSub.end],
        [0, 1, 1, 0],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
      )
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0D12' }}>
      <OffthreadVideo
        src={clip01}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Subtle bottom gradient for crisp subtitle legibility */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 68%, rgba(0,0,0,0.68) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top badge */}
      <div
        style={{
          position: 'absolute',
          top: 84,
          left: 60,
          opacity: badgeProgress,
          transform: `translateY(${interpolate(badgeProgress, [0, 1], [-18, 0])}px)`,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '14px 28px',
          borderRadius: 999,
          backgroundColor: 'rgba(15, 23, 42, 0.72)',
          border: '2px solid rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            backgroundColor: '#34D399',
          }}
        />
        <span
          style={{
            color: '#F8FAFC',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.06em',
            fontFamily: '"Noto Sans JP", "Yu Gothic UI", sans-serif',
          }}
        >
          TEST 01 ・ 実写風リップシンク
        </span>
      </div>

      {/* Native Remotion subtitle */}
      {activeSub && (
        <div
          style={{
            position: 'absolute',
            bottom: 170,
            left: 56,
            right: 56,
            display: 'flex',
            justifyContent: 'center',
            opacity: subOpacity,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.84)',
              border: '2px solid rgba(255, 255, 255, 0.24)',
              borderRadius: 24,
              padding: '24px 40px',
              textAlign: 'center',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.4)',
            }}
          >
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 48,
                fontWeight: 800,
                lineHeight: 1.35,
                letterSpacing: '0.03em',
                fontFamily: '"Noto Sans JP", "Yu Gothic UI", sans-serif',
              }}
            >
              {activeSub.text}
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
