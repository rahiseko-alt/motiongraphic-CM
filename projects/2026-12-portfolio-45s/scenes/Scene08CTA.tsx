import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY, MEDIA } from '../assets/assets';
import { EditorialBrackets, FilmGrainOverlay, YouTubeTelop } from '../components/EditorialChrome';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';

/**
 * Scene 08 (40.0s - 45.0s / 300f): CTA・締め（本物リップシンク＋余韻フェードアウト）
 */
export const Scene08CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaPop = spring({ frame: Math.max(0, frame - 12), fps, config: SPRING_PRESETS.snappy });
  const fadeOut = interpolate(frame, [268, 300], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <OffthreadVideo
        src={MEDIA.clipCta}
        startFrom={50}
        volume={1.0}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'contrast(1.06) saturate(1.04)',
        }}
      />

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(11,11,13,0.45) 0%, transparent 32%, transparent 60%, rgba(11,11,13,0.82) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Sharp Vermilion CTA Block (0px border-radius, high contrast) */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 52,
          right: 52,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: COLORS.black,
          borderLeft: `8px solid ${COLORS.accent}`,
          padding: '18px 28px',
          transform: `translateY(${interpolate(ctaPop, [0, 1], [-28, 0])}px)`,
          opacity: ctaPop,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 34,
            fontWeight: 900,
            color: COLORS.white,
          }}
        >
          動画編集・CM制作のご相談
        </div>
        <div
          style={{
            backgroundColor: COLORS.accent,
            color: COLORS.white,
            fontFamily: FONT_FAMILY,
            fontSize: 26,
            fontWeight: 900,
            padding: '8px 16px',
          }}
        >
          保存推奨
        </div>
      </div>

      <YouTubeTelop
        phrases={[
          { text: '制作のご相談は、', startFrame: 8, endFrame: 112 },
          { text: 'プロフィールから', startFrame: 112, endFrame: 268, accent: true },
        ]}
        bottom={190}
        fontSize={72}
      />

      <Sequence from={112} durationInFrames={16}>
        <Audio src={MEDIA.sfxPop} volume={0.45} />
      </Sequence>

      <EditorialBrackets color={COLORS.white} />
      <FilmGrainOverlay />

      {/* Clean 0.5s fade to black on the final beat */}
      {frame >= 268 && (
        <AbsoluteFill style={{ backgroundColor: COLORS.black, opacity: fadeOut }} />
      )}
    </AbsoluteFill>
  );
};
