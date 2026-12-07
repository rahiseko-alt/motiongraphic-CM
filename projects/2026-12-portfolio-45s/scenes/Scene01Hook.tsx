import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY, MEDIA, PORTFOLIO_AUDIO_ANALYSIS } from '../assets/assets';
import { EditorialBrackets, FilmGrainOverlay } from '../components/EditorialChrome';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import { useBeatSync } from '../../../src/shared/motion/useBeatSync';

/**
 * Scene 01 (0.0s - 2.5s / 150f): 冒頭2秒掴み Hook
 * Real volumetric light streak footage + instant kinetic typography + diagonal wipe exit.
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { beatPulse } = useBeatSync(PORTFOLIO_AUDIO_ANALYSIS);

  const line1Pop = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const line2Pop = spring({ frame: Math.max(0, frame - 34), fps, config: SPRING_PRESETS.pop });
  const line3Pop = spring({ frame: Math.max(0, frame - 68), fps, config: SPRING_PRESETS.snappy });

  // Diagonal wipe-out at 128f - 150f
  const wipePct = interpolate(frame, [128, 150], [0, 140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pulseScale = 1 + beatPulse * 0.035;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {/* Real Veo 3.1-Lite light streak motion (trimmed past initial dark frames) */}
      <OffthreadVideo
        src={MEDIA.clipHookBg}
        startFrom={175}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'contrast(1.18) saturate(1.12)',
          transform: `scale(${1.04 + beatPulse * 0.04})`,
        }}
      />

      {/* Contrast scrim for crisp typography */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(11,11,13,0.52) 0%, rgba(11,11,13,0.34) 50%, rgba(11,11,13,0.68) 100%)',
        }}
      />

      {/* Kinetic Typography */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 64px',
          transform: `scale(${pulseScale})`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 78,
            fontWeight: 900,
            color: COLORS.white,
            letterSpacing: '-0.02em',
            transform: `translateY(${interpolate(line1Pop, [0, 1], [40, 0])}px)`,
            opacity: line1Pop,
            textShadow: '0 8px 28px rgba(0,0,0,0.65)',
          }}
        >
          その動画、
        </div>

        {frame >= 34 && (
          <div
            style={{
              marginTop: 18,
              display: 'flex',
              alignItems: 'baseline',
              gap: 12,
              transform: `scale(${interpolate(line2Pop, [0, 1], [1.35, 1])})`,
              opacity: line2Pop,
            }}
          >
            <span
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 156,
                fontWeight: 900,
                color: COLORS.accent,
                lineHeight: 0.95,
                WebkitTextStroke: `14px ${COLORS.black}`,
                paintOrder: 'stroke fill',
              }}
            >
              1秒
            </span>
            <span
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 82,
                fontWeight: 900,
                color: COLORS.white,
                WebkitTextStroke: `10px ${COLORS.black}`,
                paintOrder: 'stroke fill',
              }}
            >
              で
            </span>
          </div>
        )}

        {frame >= 68 && (
          <div
            style={{
              marginTop: 16,
              fontFamily: FONT_FAMILY,
              fontSize: 72,
              fontWeight: 900,
              color: COLORS.white,
              letterSpacing: '-0.02em',
              transform: `translateY(${interpolate(line3Pop, [0, 1], [32, 0])}px)`,
              opacity: line3Pop,
              WebkitTextStroke: `10px ${COLORS.black}`,
              paintOrder: 'stroke fill',
            }}
          >
            飛ばされてない？
          </div>
        )}
      </AbsoluteFill>

      {/* Sharp Vermilion Diagonal Exit Wipe */}
      {frame >= 128 && (
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.accent,
            clipPath: `polygon(${100 - wipePct}% 0%, 100% 0%, 100% 100%, ${130 - wipePct}% 100%)`,
          }}
        />
      )}

      <Sequence from={34} durationInFrames={30}>
        <Audio src={MEDIA.sfxShutter} volume={0.75} />
      </Sequence>
      <Sequence from={124} durationInFrames={26}>
        <Audio src={MEDIA.sfxWhoosh} volume={0.65} />
      </Sequence>

      <EditorialBrackets color={COLORS.white} />
      <FilmGrainOverlay />
    </AbsoluteFill>
  );
};
