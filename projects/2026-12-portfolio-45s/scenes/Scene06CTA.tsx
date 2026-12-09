import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONT_SANS, MEDIA, TIMELINE } from '../assets/assets';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/**
 * Scene 12 — Editor's-desk end card (248f = 4.13s).
 * Tight, active ending: gold optical light-leak bookend (echoing Scene 01) sweeps across,
 * masked/spring headline + editor signature + animated SVG vector chevron.
 * Continuous light/glow/chevron motion through the final frame.
 */
export const Scene06CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Gold light-leak sweep (bookend matching Scene 01)
  const sweep = interpolate(frame, [0, 32], [-25, 125], { ...clamp, easing: (t) => t * t * (3 - 2 * t) });
  const sweepOpacity = interpolate(frame, [0, 6, 26, 38], [0, 1, 1, 0], clamp);

  const l1 = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 22, stiffness: 150, mass: 0.85 } });
  const l2 = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 20, stiffness: 170, mass: 0.85 } });
  const sig = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 24, stiffness: 140, mass: 0.9 } });

  const beat = 60 / (126 / 60);
  const bob = Math.sin((frame / beat) * Math.PI) * 10;
  const glowX = interpolate(frame, [0, durationInFrames], [22, 78]);
  const lampPulse = 0.16 + Math.sin(frame * 0.14) * 0.05;
  const outro = interpolate(frame, [durationInFrames - 16, durationInFrames], [1, 0], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black, overflow: 'hidden' }}>
      <AbsoluteFill style={{ opacity: outro }}>
        <OffthreadVideo
          src={MEDIA.clipEndcard}
          startFrom={TIMELINE.scene12CTA.startFrom}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Pull down the top-left lamp hotspot while keeping the hands warm and legible */}
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(ellipse 640px 560px at 12% 22%, rgba(11,11,13,0.82) 0%, rgba(11,11,13,0.38) 55%, rgba(11,11,13,0) 100%), linear-gradient(180deg, rgba(11,11,13,0.62) 0%, rgba(11,11,13,0.46) 50%, rgba(11,11,13,0) 68%)',
            pointerEvents: 'none',
          }}
        />

        {/* Continuous warm gold light drift across the upper frame */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse 560px 340px at ${glowX}% 42%, rgba(230,167,74,${lampPulse}) 0%, rgba(230,167,74,0) 100%)`,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            left: 72,
            right: 72,
            top: 290,
            textAlign: 'center',
            fontFamily: FONT_SANS,
            color: '#FFFFFF',
            textShadow: '0 6px 30px rgba(0,0,0,0.88)',
          }}
        >
          <div
            style={{
              fontSize: 54,
              fontWeight: 700,
              letterSpacing: '0.08em',
              opacity: interpolate(frame, [14, 26], [0, 1], clamp),
              transform: `translateY(${interpolate(l1, [0, 1], [24, 0])}px)`,
            }}
          >
            この45秒、ぜんぶ
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 112,
              fontWeight: 900,
              lineHeight: 1.15,
              opacity: interpolate(frame, [24, 36], [0, 1], clamp),
              transform: `translateY(${interpolate(l2, [0, 1], [32, 0])}px)`,
            }}
          >
            ひとりで
            <br />
            <span style={{ color: COLORS.amber }}>編集</span>しました
          </div>

          <div
            style={{
              marginTop: 44,
              opacity: interpolate(frame, [40, 56], [0, 1], clamp),
              transform: `translateY(${interpolate(sig, [0, 1], [18, 0])}px)`,
            }}
          >
            <div style={{ fontSize: 38, fontWeight: 700, letterSpacing: '0.1em', color: '#E6E2D8' }}>
              映像編集・AIモーション制作
            </div>
            <div style={{ marginTop: 18, fontSize: 56, fontWeight: 900, letterSpacing: '0.04em', color: COLORS.amber }}>
              ご依頼はプロフィールから
            </div>
            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center', transform: `translateY(${bob}px)` }}>
              <svg width="56" height="36" viewBox="0 0 56 36" fill="none">
                <path d="M6 6L28 28L50 6" stroke={COLORS.amber} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* Gold optical light-leak bookend */}
        <AbsoluteFill
          style={{
            background: `linear-gradient(90deg, transparent ${sweep - 18}%, rgba(230,167,74,0.65) ${sweep - 4}%, rgba(245,243,238,0.9) ${sweep}%, transparent ${sweep + 3}%)`,
            mixBlendMode: 'screen',
            opacity: sweepOpacity,
            pointerEvents: 'none',
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
