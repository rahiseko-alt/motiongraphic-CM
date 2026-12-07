import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_SANS, FONT_SERIF, MEDIA, PORTFOLIO_AUDIO_ANALYSIS, TIMELINE } from '../assets/assets';
import { EASE_IN_OUT_CUBIC, EASE_OUT_EXPO, WhipZoomCamera } from '../components/EditorialChrome';
import { useBeatSync } from '../../../src/shared/motion/useBeatSync';

/**
 * Scene 01 (0.0s - 3.0s / 180f): Show-Don't-Tell Optical Hook
 * 0.0s-0.65s: Flat desaturated LOG serum bottle ->
 * 0.65s-1.30s: Luminous optical specular halation wipe transforms into luxury amber CM ->
 * 1.30s-3.0s: Bold Serif masked baseline reveal (bottom=430px safe zone) + slow macro push-in + whip-zoom exit.
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { beatPulse } = useBeatSync(PORTFOLIO_AUDIO_ANALYSIS);

  // Single decisive eased optical wipe (f38 -> f78)
  const wipePct = interpolate(frame, [38, 78], [0, 100], {
    easing: EASE_IN_OUT_CUBIC,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Slow luxury macro push-in across 3.0s
  const macroScale = interpolate(frame, [0, 180], [1.0, 1.08], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // High-contrast Serif masked baseline reveals with letter-spacing settle
  const line1P = interpolate(frame, [74, 96], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const line2P = interpolate(frame, [104, 128], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const logLabelOpacity = interpolate(frame, [32, 46], [1, 0], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <WhipZoomCamera
        durationInFrames={TIMELINE.scene01.duration}
        baseScale={macroScale + beatPulse * 0.012}
        enterWhip={false}
        exitWhip={true}
      >
        {/* Base Layer: Flat Uncorrected LOG Footage */}
        <OffthreadVideo
          src={MEDIA.clipSerum}
          startFrom={50}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'saturate(0.14) contrast(0.68) brightness(1.14)',
          }}
        />

        {/* Graded Luxury Amber Layer revealed by optical specular wipe */}
        {frame >= 38 && (
          <AbsoluteFill
            style={{
              clipPath: frame < 80 ? `inset(0 ${100 - wipePct}% 0 0)` : undefined,
            }}
          >
            <OffthreadVideo
              src={MEDIA.clipSerum}
              startFrom={50}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'contrast(1.18) saturate(1.28) brightness(1.03)',
              }}
            />
          </AbsoluteFill>
        )}

        {/* Optical Specular Halation Sweep trailing the razor line */}
        {frame >= 38 && frame <= 80 && (
          <>
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: `calc(${wipePct}% - 120px)`,
                width: 120,
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(230, 167, 74, 0.35) 75%, rgba(245, 243, 238, 0.72) 100%)',
                mixBlendMode: 'screen',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: `${wipePct}%`,
                width: 3,
                marginLeft: -1.5,
                backgroundColor: COLORS.white,
                boxShadow: '0 0 24px rgba(230, 167, 74, 0.85)',
              }}
            />
          </>
        )}
      </WhipZoomCamera>

      {/* Dark radial luminance scrim behind serif zone for 4:2:0 razor legibility */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(11,11,13,0.42) 0%, transparent 25%, transparent 50%, rgba(11,11,13,0.88) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Minimal setup label (safe zone top=210px, 42px) */}
      {frame < 48 && (
        <div
          style={{
            position: 'absolute',
            top: 210,
            left: 68,
            fontFamily: FONT_SANS,
            fontSize: 42,
            fontWeight: 700,
            color: COLORS.white,
            letterSpacing: '0.12em',
            opacity: logLabelOpacity,
          }}
        >
          未補正素材
        </div>
      )}

      {/* High-Contrast Bold Serif Masked Typography (safe zone bottom=430px) */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          right: 164,
          bottom: 430,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          pointerEvents: 'none',
        }}
      >
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 68,
              fontWeight: 700,
              color: COLORS.white,
              letterSpacing: `${interpolate(line1P, [0, 1], [0.22, 0.10])}em`,
              lineHeight: 1.24,
              textShadow: '0 4px 20px rgba(11,11,13,0.85)',
              transform: `translateY(${interpolate(line1P, [0, 1], [92, 0])}px)`,
            }}
          >
            一滴のツヤ、
          </div>
        </div>
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 78,
              fontWeight: 700,
              color: COLORS.white,
              letterSpacing: `${interpolate(line2P, [0, 1], [0.20, 0.08])}em`,
              lineHeight: 1.2,
              textShadow: '0 4px 24px rgba(11,11,13,0.9)',
              transform: `translateY(${interpolate(line2P, [0, 1], [104, 0])}px)`,
            }}
          >
            素肌が応える
          </div>
        </div>
      </div>

      <Sequence from={36} durationInFrames={20}>
        <Audio src={MEDIA.sfxWhoosh} volume={0.75} />
      </Sequence>
      <Sequence from={78} durationInFrames={16}>
        <Audio src={MEDIA.sfxShutter} volume={0.68} />
      </Sequence>
    </AbsoluteFill>
  );
};
