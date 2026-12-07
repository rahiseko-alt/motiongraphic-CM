import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY, MEDIA } from '../assets/assets';
import { EditorialBrackets, FilmGrainOverlay, YouTubeTelop } from '../components/EditorialChrome';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';

/**
 * Scene 04 (10.8s - 14.9s / 246f): オリジナル3Dクレイキャラ 本物リップシンク
 */
export const Scene04Clay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Horizontal shutter wipe-in
  const wipeIn = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const xOffset = interpolate(wipeIn, [0, 1], [1080, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
      <AbsoluteFill style={{ transform: `translateX(${xOffset}px)` }}>
        <OffthreadVideo
          src={MEDIA.clipClay}
          startFrom={28}
          volume={1.0}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.06) saturate(1.05)',
          }}
        />
      </AbsoluteFill>

      {/* Sharp paper-white top editorial band (polarity contrast) */}
      <div
        style={{
          position: 'absolute',
          top: 76,
          left: 52,
          backgroundColor: COLORS.black,
          color: COLORS.white,
          fontFamily: FONT_FAMILY,
          fontSize: 28,
          fontWeight: 900,
          padding: '10px 22px',
          letterSpacing: '0.04em',
        }}
      >
        3D クレイ表現
      </div>

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, transparent 65%, rgba(11,11,13,0.76) 100%)',
          pointerEvents: 'none',
        }}
      />

      <YouTubeTelop
        phrases={[
          { text: '立体の質感も、', startFrame: 6, endFrame: 86 },
          { text: 'テンポ良く、', startFrame: 86, endFrame: 158 },
          { text: '繋ぎます', startFrame: 158, endFrame: 244, accent: true },
        ]}
        bottom={190}
        fontSize={72}
      />

      <Sequence from={0} durationInFrames={22}>
        <Audio src={MEDIA.sfxWhoosh} volume={0.5} />
      </Sequence>
      <Sequence from={158} durationInFrames={16}>
        <Audio src={MEDIA.sfxPop} volume={0.45} />
      </Sequence>

      <EditorialBrackets color={COLORS.black} />
      <FilmGrainOverlay />
    </AbsoluteFill>
  );
};
