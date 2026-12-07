import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_SANS, FONT_SERIF, MEDIA, PORTFOLIO_AUDIO_ANALYSIS, TIMELINE } from '../assets/assets';
import { EASE_OUT_EXPO, EditorialCaption, WhipZoomCamera } from '../components/EditorialChrome';
import { useBeatSync } from '../../../src/shared/motion/useBeatSync';

/**
 * Scene 06 (21.0s - 26.0s / 300f): Live-Action CTA + Bespoke Full-Circle Signature End-Card
 * Echoes the opening golden amber serum motif at subtle opacity behind quiet, authoritative typography.
 */
export const Scene06CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { beatPulse } = useBeatSync(PORTFOLIO_AUDIO_ANALYSIS);

  const END_START = 216; // Final 1.4s bespoke signature end-card
  const endEnterP = interpolate(frame, [END_START, END_START + 18], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const line2P = interpolate(frame, [END_START + 12, END_START + 30], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [278, 300], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ctaScale = interpolate(frame, [0, END_START], [1.0, 1.05]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {frame < END_START + 16 && (
        <>
          <WhipZoomCamera
            durationInFrames={END_START + 16}
            baseScale={ctaScale + beatPulse * 0.008}
            enterWhip={true}
            exitWhip={false}
          >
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
          </WhipZoomCamera>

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
              { text: 'プロフィールから', startFrame: 108, endFrame: END_START, highlight: true },
            ]}
            bottom={360}
            fontSize={68}
            beatPulse={beatPulse}
          />
        </>
      )}

      {/* Bespoke Full-Circle Editorial Signature End-Card (f216 - f300) */}
      {frame >= END_START && (
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.black,
            opacity: endEnterP,
          }}
        >
          {/* Full-circle golden serum visual echo at restrained 20% opacity */}
          <OffthreadVideo
            src={MEDIA.clipSerum}
            startFrom={160}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.22,
              filter: 'contrast(1.15) saturate(1.2)',
              transform: `scale(${interpolate(endEnterP, [0, 1], [1.14, 1.04])})`,
            }}
          />

          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              padding: '0 80px',
              textAlign: 'center',
            }}
          >
            <div style={{ overflow: 'hidden' }}>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 42,
                  fontWeight: 700,
                  color: COLORS.muted,
                  letterSpacing: `${interpolate(endEnterP, [0, 1], [0.34, 0.22])}em`,
                  transform: `translateY(${interpolate(endEnterP, [0, 1], [54, 0])}px)`,
                }}
              >
                映像編集・CM制作
              </div>
            </div>

            <div style={{ overflow: 'hidden', marginTop: 28 }}>
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 66,
                  fontWeight: 700,
                  color: COLORS.white,
                  letterSpacing: `${interpolate(line2P, [0, 1], [0.18, 0.08])}em`,
                  lineHeight: 1.28,
                  transform: `translateY(${interpolate(line2P, [0, 1], [86, 0])}px)`,
                }}
              >
                ご相談はプロフィールへ
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {frame >= 278 && (
        <AbsoluteFill style={{ backgroundColor: COLORS.black, opacity: fadeOut }} />
      )}

      <Sequence from={0} durationInFrames={16}>
        <Audio src={MEDIA.sfxWhoosh} volume={0.55} />
      </Sequence>
      <Sequence from={108} durationInFrames={14}>
        <Audio src={MEDIA.sfxPop} volume={0.45} />
      </Sequence>
      <Sequence from={END_START} durationInFrames={18}>
        <Audio src={MEDIA.sfxShutter} volume={0.68} />
      </Sequence>
    </AbsoluteFill>
  );
};
