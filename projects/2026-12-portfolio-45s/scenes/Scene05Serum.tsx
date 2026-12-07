import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_SANS, FONT_SERIF, MEDIA } from '../assets/assets';
import { EASE_IN_OUT_CUBIC, EASE_OUT_EXPO, EditorialShutterIn } from '../components/EditorialChrome';

/**
 * Scene 05 (14.2s - 19.2s / 300f): LOG -> Luxury Beauty Serum CM Catharsis
 * Starts flat/desaturated (0.9s setup), then ONE decisive eased razor-wipe transforms it
 * into rich golden-amber luxury beauty CM with high-contrast Serif masked typography.
 */
export const Scene05Serum: React.FC = () => {
  const frame = useCurrentFrame();

  // Single decisive eased wipe from 0% -> 100% between f54 and f102
  const wipePct = interpolate(frame, [54, 102], [0, 100], {
    easing: EASE_IN_OUT_CUBIC,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Masked Serif baseline reveals after color grade transformation completes
  const line1P = interpolate(frame, [112, 134], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const line2P = interpolate(frame, [168, 192], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const logLabelOpacity = interpolate(frame, [46, 62], [1, 0], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {/* Base Layer: Flat Uncorrected LOG Footage */}
      <OffthreadVideo
        src={MEDIA.clipSerum}
        startFrom={18}
        playbackRate={0.95}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'saturate(0.14) contrast(0.68) brightness(1.14)',
        }}
      />

      {/* Graded Luxury Layer revealed left-to-right by single decisive eased wipe */}
      {frame >= 54 && (
        <AbsoluteFill
          style={{
            clipPath: frame < 104 ? `inset(0 ${100 - wipePct}% 0 0)` : undefined,
          }}
        >
          <OffthreadVideo
            src={MEDIA.clipSerum}
            startFrom={18}
            playbackRate={0.95}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'contrast(1.16) saturate(1.26) brightness(1.02)',
            }}
          />
        </AbsoluteFill>
      )}

      {/* Razor Wipe Line (visible only during active sweep) */}
      {frame >= 54 && frame <= 103 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${wipePct}%`,
            width: 4,
            marginLeft: -2,
            backgroundColor: COLORS.white,
          }}
        />
      )}

      {/* Subtle bottom vignette for crisp serif legibility */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(11,11,13,0.45) 0%, transparent 28%, transparent 56%, rgba(11,11,13,0.82) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Minimal setup label (safe zone top=210px, 42px readable, no badge box) */}
      {frame < 64 && (
        <div
          style={{
            position: 'absolute',
            top: 210,
            left: 64,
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

      {/* Luxury High-Contrast Serif Masked Typography (safe zone bottom=360px) */}
      <div
        style={{
          position: 'absolute',
          left: 64,
          right: 160,
          bottom: 360,
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          pointerEvents: 'none',
        }}
      >
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 64,
              fontWeight: 400,
              color: COLORS.white,
              letterSpacing: '0.14em',
              lineHeight: 1.25,
              transform: `translateY(${interpolate(line1P, [0, 1], [90, 0])}px)`,
            }}
          >
            一滴のツヤ、
          </div>
        </div>
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 76,
              fontWeight: 400,
              color: COLORS.white,
              letterSpacing: '0.10em',
              lineHeight: 1.2,
              transform: `translateY(${interpolate(line2P, [0, 1], [100, 0])}px)`,
            }}
          >
            素肌が応える
          </div>
        </div>
      </div>

      <EditorialShutterIn duration={16} direction="up" />

      <Sequence from={54} durationInFrames={20}>
        <Audio src={MEDIA.sfxWhoosh} volume={0.75} />
      </Sequence>
      <Sequence from={102} durationInFrames={16}>
        <Audio src={MEDIA.sfxShutter} volume={0.65} />
      </Sequence>
    </AbsoluteFill>
  );
};
