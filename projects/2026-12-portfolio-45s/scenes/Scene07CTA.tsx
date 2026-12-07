import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_SANS, MEDIA } from '../assets/assets';
import { EASE_OUT_EXPO, EditorialCaption, EditorialShutterIn } from '../components/EditorialChrome';

/**
 * Scene 07 (23.0s - 28.0s / 300f): Authoritative Editorial CTA + Obsidian Signature End-Card
 * Zero web-banner headers, zero fake badges, generous breathing room in 9:16 safe zones.
 */
export const Scene07CTA: React.FC = () => {
  const frame = useCurrentFrame();

  // Transition to authoritative obsidian end-card at f222 (last 1.3s)
  const endCardP = interpolate(frame, [222, 238], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const endFadeOut = interpolate(frame, [278, 300], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {frame < 238 && (
        <>
          <OffthreadVideo
            src={MEDIA.clipCta}
            startFrom={50}
            volume={1.45}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'contrast(1.07) saturate(1.05)',
            }}
          />

          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, transparent 58%, rgba(11,11,13,0.78) 100%)',
              pointerEvents: 'none',
            }}
          />

          <EditorialCaption
            phrases={[
              { text: '制作のご相談は、', startFrame: 8, endFrame: 108 },
              { text: 'プロフィールから', startFrame: 108, endFrame: 222, highlight: true },
            ]}
            bottom={350}
            fontSize={68}
          />

          <EditorialShutterIn duration={16} direction="left" />
        </>
      )}

      {/* Minimal Authoritative Obsidian End-Card (f222 - f300) */}
      {frame >= 222 && (
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.black,
            transform: `translateY(${interpolate(endCardP, [0, 1], [100, 0])}%)`,
            justifyContent: 'center',
            alignItems: 'flex-start',
            padding: '0 84px',
          }}
        >
          <div style={{ overflow: 'hidden' }}>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 84,
                fontWeight: 900,
                color: COLORS.white,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                transform: `translateY(${interpolate(endCardP, [0, 1], [90, 0])}px)`,
              }}
            >
              映像で、
            </div>
          </div>
          <div style={{ overflow: 'hidden', marginTop: 14 }}>
            <div
              style={{
                display: 'inline-block',
                fontFamily: FONT_SANS,
                fontSize: 88,
                fontWeight: 900,
                color: COLORS.white,
                backgroundColor: COLORS.accent,
                padding: '10px 26px',
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                transform: `translateY(${interpolate(endCardP, [0, 1], [110, 0])}px)`,
              }}
            >
              心を動かす
            </div>
          </div>
        </AbsoluteFill>
      )}

      {frame >= 278 && (
        <AbsoluteFill style={{ backgroundColor: COLORS.black, opacity: endFadeOut }} />
      )}

      <Sequence from={108} durationInFrames={14}>
        <Audio src={MEDIA.sfxPop} volume={0.45} />
      </Sequence>
      <Sequence from={222} durationInFrames={18}>
        <Audio src={MEDIA.sfxShutter} volume={0.7} />
      </Sequence>
    </AbsoluteFill>
  );
};
