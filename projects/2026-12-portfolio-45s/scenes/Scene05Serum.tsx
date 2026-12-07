import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY, MEDIA, PORTFOLIO_AUDIO_ANALYSIS } from '../assets/assets';
import { FilmGrainOverlay } from '../components/EditorialChrome';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import { useBeatSync } from '../../../src/shared/motion/useBeatSync';

/**
 * Scene 05 (14.9s - 21.5s / 396f): 美容系商品紹介CM（無印オリジナルセラム・本物雫動画）
 */
export const Scene05Serum: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { beatPulse } = useBeatSync(PORTFOLIO_AUDIO_ANALYSIS);

  // Smooth vertical shutter reveal
  const revealY = interpolate(frame, [0, 20], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const title1 = spring({ frame: Math.max(0, frame - 26), fps, config: SPRING_PRESETS.smooth });
  const title2 = spring({ frame: Math.max(0, frame - 150), fps, config: SPRING_PRESETS.smooth });

  // SVG hairline arc drawing around the bottle focal area
  const arcLen = 1400;
  const arcOffset = interpolate(frame, [16, 120], [arcLen, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <AbsoluteFill style={{ clipPath: `inset(${revealY}% 0% 0% 0%)` }}>
        <OffthreadVideo
          src={MEDIA.clipSerum}
          startFrom={18}
          playbackRate={0.82}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.08) saturate(1.06)',
            transform: `scale(${1.02 + beatPulse * 0.015})`,
          }}
        />
      </AbsoluteFill>

      {/* Editorial dark vignette for luxury contrast */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(11,11,13,0.72) 0%, transparent 28%, transparent 66%, rgba(11,11,13,0.84) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Precision SVG hairline geometry */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <circle
          cx={540}
          cy={940}
          r={410}
          fill="none"
          stroke={COLORS.white}
          strokeWidth={1.5}
          strokeDasharray={arcLen}
          strokeDashoffset={arcOffset}
          opacity={0.32}
        />
      </svg>

      {/* Top Editorial Category Mark */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 64,
          fontFamily: FONT_FAMILY,
          fontSize: 30,
          fontWeight: 700,
          color: COLORS.white,
          letterSpacing: '0.18em',
          opacity: interpolate(frame, [10, 30], [0, 0.85], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        美容・商品CM演出
      </div>

      {/* Luxury Kinetic Copy */}
      <div
        style={{
          position: 'absolute',
          left: 64,
          right: 64,
          bottom: 180,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 66,
            fontWeight: 700,
            color: COLORS.white,
            letterSpacing: '0.04em',
            transform: `translateY(${interpolate(title1, [0, 1], [36, 0])}px)`,
            opacity: title1,
          }}
        >
          一滴のツヤ、
        </div>
        {frame >= 150 && (
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 78,
              fontWeight: 900,
              color: COLORS.white,
              letterSpacing: '0.02em',
              transform: `translateY(${interpolate(title2, [0, 1], [36, 0])}px)`,
              opacity: title2,
            }}
          >
            素肌が応える
          </div>
        )}
      </div>

      <Sequence from={0} durationInFrames={24}>
        <Audio src={MEDIA.sfxWhoosh} volume={0.55} />
      </Sequence>

      <FilmGrainOverlay opacity={0.05} />
    </AbsoluteFill>
  );
};
