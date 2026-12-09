import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONT_SANS, MEDIA } from '../assets/assets';

/**
 * Scene 08 — Dynamic Sports / Brand CM (Urban Runner, 300f = 5.0s).
 * High-energy sports commercial styling: bold skewed typography, vermilion
 * accent slash, crisp kinetic progress bars. Fixed 1.0 camera, zero zoom bounce.
 */
export const Scene08Sports: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const punchSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 16, stiffness: 240, mass: 0.7 },
  });
  const slideX = interpolate(punchSpring, [0, 1], [-90, 0]);
  const titleOpacity = interpolate(frame, [14, 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 18, stiffness: 200, mass: 0.8 },
  });
  const subX = interpolate(subSpring, [0, 1], [80, 0]);
  const subOpacity = interpolate(frame, [42, 56], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#111114', overflow: 'hidden' }}>
      <OffthreadVideo
        src={MEDIA.clipRunner}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Crisp bottom dark scrim */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(12,12,16,0.28) 0%, rgba(12,12,16,0) 24%, rgba(12,12,16,0) 60%, rgba(10,10,14,0.88) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top-left sports/brand badge */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 64,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          opacity: interpolate(frame, [6, 20], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <div
          style={{
            width: 14,
            height: 28,
            backgroundColor: COLORS.accent,
            transform: 'skewX(-16deg)',
          }}
        />
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: '0.22em',
            color: '#FFFFFF',
            textShadow: '0 2px 10px rgba(0,0,0,0.65)',
          }}
        >
          SPORTS / DYNAMIC CM
        </span>
      </div>

      {/* Bottom bold kinetic sports headline */}
      <div
        style={{
          position: 'absolute',
          left: 64,
          right: 64,
          bottom: 220,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            backgroundColor: COLORS.accent,
            padding: '10px 28px',
            transform: `translateX(${slideX}px) skewX(-10deg)`,
            opacity: titleOpacity,
            marginBottom: 16,
            boxShadow: '0 8px 24px rgba(232, 67, 45, 0.45)',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              transform: 'skewX(10deg)',
              fontFamily: FONT_SANS,
              fontSize: 64,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.02em',
            }}
          >
            止まらない、
          </span>
        </div>

        <div
          style={{
            transform: `translateX(${subX}px)`,
            opacity: subOpacity,
            fontFamily: FONT_SANS,
            fontSize: 82,
            fontWeight: 900,
            fontStyle: 'italic',
            lineHeight: 1.15,
            color: '#FFFFFF',
            textShadow: '0 6px 24px rgba(0,0,0,0.85)',
          }}
        >
          熱量を刻む。
        </div>

        <div
          style={{
            marginTop: 18,
            opacity: subOpacity,
            fontFamily: FONT_SANS,
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: '0.14em',
            color: '#E2E4EA',
          }}
        >
          スポーツ ・ ファッション ・ スピード感あるブランド映像
        </div>
      </div>
    </AbsoluteFill>
  );
};
