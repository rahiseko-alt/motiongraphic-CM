import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONT_SANS, FONT_SERIF, MEDIA } from '../assets/assets';

/**
 * Scene 10 — Original Camera Lens Flare Signature End-Card (282f = 4.7s).
 * Uses dedicated camera lens flare clip (zero reuse of the opening serum bottle).
 * Steady 1.0 framing, ultra-legible CTA over the dark upper-right negative space.
 */
export const Scene06CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 24, stiffness: 120, mass: 0.9 },
  });
  const titleY = interpolate(titleSpring, [0, 1], [28, 0]);
  const titleOpacity = interpolate(frame, [14, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ctaOpacity = interpolate(frame, [38, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const tagsOpacity = interpolate(frame, [66, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const outroFade = interpolate(frame, [252, 282], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const tags = ['TVテロップ', '商品CM', 'SNS広告', '採用VP'];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black, overflow: 'hidden' }}>
      <AbsoluteFill style={{ opacity: outroFade }}>
        <OffthreadVideo
          src={MEDIA.clipLensFlare}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* Soft radial scrim to guarantee crisp text contrast */}
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg, rgba(11,11,13,0.52) 0%, rgba(11,11,13,0.42) 50%, rgba(11,11,13,0.68) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Center-upper clean typography over negative space */}
        <div
          style={{
            position: 'absolute',
            left: 64,
            right: 64,
            top: 520,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 96,
              height: 3,
              backgroundColor: COLORS.amber,
              marginBottom: 34,
              opacity: titleOpacity,
            }}
          />

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: '0.26em',
              color: COLORS.amber,
              opacity: titleOpacity,
              transform: `translateY(${titleY}px)`,
              marginBottom: 22,
            }}
          >
            映像編集 ・ CM制作
          </div>

          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 66,
              fontWeight: 700,
              letterSpacing: '0.06em',
              lineHeight: 1.35,
              color: '#FFFFFF',
              textShadow: '0 6px 28px rgba(0,0,0,0.85)',
              opacity: ctaOpacity,
            }}
          >
            ご相談は
            <br />
            プロフィールへ
          </div>

          {/* Capability chips */}
          <div
            style={{
              marginTop: 48,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 14,
              opacity: tagsOpacity,
            }}
          >
            {tags.map((t) => (
              <div
                key={t}
                style={{
                  padding: '10px 22px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(230, 167, 74, 0.55)',
                  fontFamily: FONT_SANS,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: '#F5F3EE',
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
