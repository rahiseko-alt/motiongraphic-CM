import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY, MEDIA } from '../assets/assets';
import { EditorialBrackets, FilmGrainOverlay, YouTubeTelop } from '../components/EditorialChrome';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';

/**
 * Scene 02 (2.5s - 6.6s / 246f): 実写 本物リップシンク + YouTube風テロップ + ワイプ予告
 */
export const Scene02Live: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sharp reveal from diagonal wipe
  const reveal = interpolate(frame, [0, 14], [0, 140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Top-right anime preview wipe slides in at frame 120
  const wipePop = spring({
    frame: Math.max(0, frame - 120),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <AbsoluteFill
        style={{
          clipPath:
            frame < 14
              ? `polygon(0% 0%, ${reveal}% 0%, ${reveal - 30}% 100%, 0% 100%)`
              : undefined,
        }}
      >
        <OffthreadVideo
          src={MEDIA.clipLive}
          startFrom={50}
          volume={1.0}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.06) saturate(1.04)',
          }}
        />
      </AbsoluteFill>

      {/* Bottom editorial gradient for YouTube telop legibility */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, transparent 62%, rgba(11,11,13,0.78) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Sharp top-right preview wipe of upcoming Anime world */}
      {frame >= 120 && (
        <div
          style={{
            position: 'absolute',
            top: 88,
            right: 52,
            width: 252,
            height: 448,
            border: `4px solid ${COLORS.accent}`,
            overflow: 'hidden',
            backgroundColor: COLORS.black,
            transform: `translateX(${interpolate(wipePop, [0, 1], [320, 0])}px)`,
            boxShadow: '0 14px 36px rgba(0,0,0,0.55)',
          }}
        >
          <OffthreadVideo
            src={MEDIA.clipAnime}
            startFrom={60}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: COLORS.accent,
              color: COLORS.white,
              fontFamily: FONT_FAMILY,
              fontSize: 22,
              fontWeight: 900,
              textAlign: 'center',
              padding: '6px 0',
            }}
          >
            アニメも動く
          </div>
        </div>
      )}

      {/* Phrase-synced YouTube-style telops */}
      <YouTubeTelop
        phrases={[
          { text: '編集ひとつで、', startFrame: 8, endFrame: 76 },
          { text: '最後まで、', startFrame: 76, endFrame: 146 },
          { text: '見たくなる', startFrame: 146, endFrame: 244, accent: true },
        ]}
        bottom={190}
        fontSize={74}
      />

      <Sequence from={8} durationInFrames={16}>
        <Audio src={MEDIA.sfxPop} volume={0.45} />
      </Sequence>
      <Sequence from={120} durationInFrames={24}>
        <Audio src={MEDIA.sfxWhoosh} volume={0.45} />
      </Sequence>

      <EditorialBrackets color={COLORS.white} />
      <FilmGrainOverlay />
    </AbsoluteFill>
  );
};
