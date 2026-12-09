import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_SANS, MEDIA } from '../assets/assets';

/**
 * Scene 07 — Outdoor Lifestyle / Corporate VP & Recruitment PR (Morning Walk, 300f = 5.0s).
 * Clean natural-light documentary/brand aesthetic: fixed 1.0 camera,
 * crisp editorial subtitle card, zero zoom bounce, zero whoosh SFX.
 */
export const Scene07Lifestyle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const copySpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 24, stiffness: 130, mass: 0.9 },
  });
  const copyY = interpolate(copySpring, [0, 1], [32, 0]);
  const copyOpacity = interpolate(frame, [18, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const barScale = interpolate(frame, [30, 74], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0E1210', overflow: 'hidden' }}>
      <OffthreadVideo
        src={MEDIA.clipWalk}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Clean editorial scrim */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(10,16,12,0.32) 0%, rgba(10,16,12,0) 24%, rgba(10,16,12,0) 60%, rgba(10,16,12,0.82) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top editorial bar */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 64,
          right: 64,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: interpolate(frame, [8, 24], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.22em',
            color: '#F4F8F5',
            textShadow: '0 2px 10px rgba(0,0,0,0.6)',
          }}
        >
          BRAND MOVIE / RECRUITMENT VP
        </span>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 20,
            fontWeight: 600,
            letterSpacing: '0.14em',
            color: '#A7F3D0',
            textShadow: '0 2px 10px rgba(0,0,0,0.6)',
          }}
        >
          NATURAL GRADE
        </span>
      </div>

      {/* Bottom crisp editorial typography */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          right: 68,
          bottom: 225,
          opacity: copyOpacity,
          transform: `translateY(${copyY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 74,
            fontWeight: 900,
            lineHeight: 1.28,
            letterSpacing: '0.02em',
            color: '#FFFFFF',
            textShadow: '0 6px 26px rgba(0,0,0,0.72)',
          }}
        >
          空気感まで、
          <br />
          映像に宿す。
        </div>
        <div
          style={{
            marginTop: 22,
            width: 340,
            height: 4,
            backgroundColor: '#34D399',
            transformOrigin: 'left center',
            transform: `scaleX(${barScale})`,
          }}
        />
        <div
          style={{
            marginTop: 20,
            fontFamily: FONT_SANS,
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: '0.1em',
            color: '#E2F2E9',
            textShadow: '0 2px 12px rgba(0,0,0,0.7)',
          }}
        >
          企業VP ・ 採用動画 ・ 店舗プロモーション
        </div>
      </div>
    </AbsoluteFill>
  );
};
