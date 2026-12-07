import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY, MEDIA, PORTFOLIO_AUDIO_ANALYSIS } from '../assets/assets';
import { EditorialBrackets, FilmGrainOverlay, YouTubeTelop } from '../components/EditorialChrome';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import { useBeatSync } from '../../../src/shared/motion/useBeatSync';

/**
 * Scene 06 (21.5s - 28.5s / 420f): 色味 Before / After 実演 + 波形メーター + YouTubeテロップ
 */
export const Scene06ColorGrade: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { bassEnergy, highEnergy, rmsEnergy } = useBeatSync(PORTFOLIO_AUDIO_ANALYSIS);

  // Split-screen wipe sweeps from 18% -> 82% -> 22% -> 50%
  const splitPct =
    frame < 120
      ? interpolate(frame, [0, 120], [18, 84], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : frame < 260
        ? interpolate(frame, [120, 260], [84, 16], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : interpolate(frame, [260, 420], [16, 50], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const switchToLive = frame >= 210;
  const headerPop = spring({ frame, fps, config: SPRING_PRESETS.snappy });

  const meterBars = [
    rmsEnergy,
    bassEnergy,
    highEnergy,
    (rmsEnergy + bassEnergy) * 0.5,
    (bassEnergy + highEnergy) * 0.5,
    rmsEnergy * 0.85,
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {/* RIGHT / FULL: Color-Graded Cinematic Look */}
      <AbsoluteFill>
        {!switchToLive ? (
          <OffthreadVideo
            src={MEDIA.clipSerum}
            startFrom={30}
            playbackRate={0.9}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'contrast(1.18) saturate(1.25) brightness(1.04)',
            }}
          />
        ) : (
          <OffthreadVideo
            src={MEDIA.clipLive}
            startFrom={90}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'contrast(1.14) saturate(1.18) brightness(1.02)',
            }}
          />
        )}
      </AbsoluteFill>

      {/* LEFT: Raw Flat LOG Uncorrected Look */}
      <AbsoluteFill
        style={{
          clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
        }}
      >
        {!switchToLive ? (
          <OffthreadVideo
            src={MEDIA.clipSerum}
            startFrom={30}
            playbackRate={0.9}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'saturate(0.32) contrast(0.76) brightness(1.08)',
            }}
          />
        ) : (
          <OffthreadVideo
            src={MEDIA.clipLive}
            startFrom={90}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'saturate(0.32) contrast(0.76) brightness(1.08)',
            }}
          />
        )}
      </AbsoluteFill>

      {/* Split Wipe Bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${splitPct}%`,
          width: 6,
          marginLeft: -3,
          backgroundColor: COLORS.accent,
          boxShadow: '0 0 24px rgba(232,67,45,0.7)',
        }}
      />

      {/* Top Labels (Sharp blocks, no rounded cards) */}
      <div
        style={{
          position: 'absolute',
          top: 86,
          left: 52,
          right: 52,
          display: 'flex',
          justifyContent: 'space-between',
          opacity: headerPop,
        }}
      >
        <div
          style={{
            backgroundColor: COLORS.black,
            color: COLORS.white,
            fontFamily: FONT_FAMILY,
            fontSize: 28,
            fontWeight: 900,
            padding: '10px 20px',
          }}
        >
          補正前 LOG
        </div>
        <div
          style={{
            backgroundColor: COLORS.accent,
            color: COLORS.white,
            fontFamily: FONT_FAMILY,
            fontSize: 28,
            fontWeight: 900,
            padding: '10px 20px',
          }}
        >
          カラー補正後
        </div>
      </div>

      {/* Deterministic Audio Energy Meter (Top Center) */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 52,
          display: 'flex',
          alignItems: 'flex-end',
          gap: 6,
          height: 44,
        }}
      >
        {meterBars.map((val, idx) => (
          <div
            key={idx}
            style={{
              width: 10,
              height: Math.max(8, Math.round(val * 44)),
              backgroundColor: idx % 2 === 0 ? COLORS.white : COLORS.accent,
            }}
          />
        ))}
      </div>

      <YouTubeTelop
        phrases={[
          { text: '色と音の設計で、', startFrame: 12, endFrame: 195 },
          { text: '映像の格が変わる', startFrame: 195, endFrame: 416, accent: true },
        ]}
        bottom={190}
        fontSize={70}
      />

      <Sequence from={195} durationInFrames={18}>
        <Audio src={MEDIA.sfxPop} volume={0.5} />
      </Sequence>
      <Sequence from={210} durationInFrames={20}>
        <Audio src={MEDIA.sfxShutter} volume={0.6} />
      </Sequence>

      <EditorialBrackets color={COLORS.white} />
      <FilmGrainOverlay />
    </AbsoluteFill>
  );
};
