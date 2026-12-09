import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_SANS, FONT_SERIF, MEDIA, TIMELINE } from '../assets/assets';

/**
 * Scene 03 — Food & Beverage Sizzle CM (Latte Art & Steam, 300f = 5.0s).
 * Warm luxury gourmet CM styling: fixed 1.0 camera, refined serif copy,
 * golden hairline wipe, zero zoom bounce, zero whoosh SFX.
 */
export const Scene03Sizzle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tagOpacity = interpolate(frame, [10, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const lineWidth = interpolate(frame, [18, 56], [0, 260], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const titleSpring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 24, stiffness: 120, mass: 0.9 },
  });
  const titleY = interpolate(titleSpring, [0, 1], [34, 0]);
  const titleOpacity = interpolate(frame, [24, 46], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subOpacity = interpolate(frame, [62, 86], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#120D0A', overflow: 'hidden' }}>
      <OffthreadVideo
        src={MEDIA.clipMatcha}
        startFrom={TIMELINE.scene03Sizzle.startFrom}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Subtle warm vignette & bottom scrim for effortless typography legibility */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(18,12,8,0.28) 0%, rgba(18,12,8,0.0) 26%, rgba(18,12,8,0.08) 62%, rgba(12,8,5,0.82) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top-left genre badge */}
      <div
        style={{
          position: 'absolute',
          top: 92,
          left: 64,
          opacity: tagOpacity,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            width: 34,
            height: 2,
            backgroundColor: '#E6A74A',
          }}
        />
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: '0.24em',
            color: '#F5E6CC',
            textShadow: '0 2px 10px rgba(0,0,0,0.65)',
          }}
        >
          FOOD &amp; BEVERAGE CM
        </span>
      </div>

      {/* Bottom luxury gourmet copy */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          right: 68,
          bottom: 230,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: lineWidth,
            height: 2,
            background: 'linear-gradient(90deg, transparent, #E6A74A, transparent)',
            marginBottom: 28,
          }}
        />
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 1.32,
            letterSpacing: '0.06em',
            color: '#FFFDF8',
            textShadow: '0 6px 28px rgba(0,0,0,0.75)',
            transform: `translateY(${titleY}px)`,
            opacity: titleOpacity,
          }}
        >
          香る一杯、
          <br />
          記憶に残る。
        </div>
        <div
          style={{
            marginTop: 24,
            fontFamily: FONT_SANS,
            fontSize: 26,
            fontWeight: 500,
            letterSpacing: '0.18em',
            color: '#E6C792',
            opacity: subOpacity,
            textShadow: '0 2px 12px rgba(0,0,0,0.7)',
          }}
        >
          シズル演出 ・ 飲食 / D2Cプロモーション
        </div>
      </div>
    </AbsoluteFill>
  );
};
