import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY, MEDIA } from '../assets/assets';
import { EditorialBrackets, FilmGrainOverlay, YouTubeTelop } from '../components/EditorialChrome';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';

/**
 * Scene 03 (6.6s - 10.8s / 252f): オリジナルアニメ少女 本物リップシンク＋動く髪・表情＋実写ワイプ
 */
export const Scene03Anime: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Match-cut expansion from the top-right wipe position
  const expand = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const clipTop = interpolate(expand, [0, 1], [88, 0]);
  const clipLeft = interpolate(expand, [0, 1], [776, 0]);
  const clipRight = interpolate(expand, [0, 1], [52, 0]);
  const clipBottom = interpolate(expand, [0, 1], [1384, 0]);

  const reactionPop = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <AbsoluteFill
        style={{
          clipPath:
            frame < 18
              ? `inset(${clipTop}px ${clipRight}px ${clipBottom}px ${clipLeft}px)`
              : undefined,
        }}
      >
        <OffthreadVideo
          src={MEDIA.clipAnime}
          startFrom={50}
          volume={1.0}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.04) saturate(1.06)',
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, transparent 62%, rgba(11,11,13,0.78) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Live-action creator reaction wipe (real video, bottom-right above telop) */}
      {frame >= 28 && (
        <div
          style={{
            position: 'absolute',
            right: 52,
            bottom: 350,
            width: 230,
            height: 310,
            border: `4px solid ${COLORS.white}`,
            overflow: 'hidden',
            backgroundColor: COLORS.black,
            transform: `scale(${interpolate(reactionPop, [0, 1], [0.7, 1])})`,
            opacity: reactionPop,
            boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
          }}
        >
          <OffthreadVideo
            src={MEDIA.clipCta}
            startFrom={0}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: COLORS.black,
              color: COLORS.white,
              fontFamily: FONT_FAMILY,
              fontSize: 20,
              fontWeight: 700,
              textAlign: 'center',
              padding: '4px 0',
            }}
          >
            アニメ表現
          </div>
        </div>
      )}

      <YouTubeTelop
        phrases={[
          { text: '絵の世界も、', startFrame: 6, endFrame: 78 },
          { text: '動きと声で、', startFrame: 78, endFrame: 158 },
          { text: '生きてくる', startFrame: 158, endFrame: 250, accent: true },
        ]}
        bottom={190}
        fontSize={72}
      />

      <Sequence from={78} durationInFrames={16}>
        <Audio src={MEDIA.sfxPop} volume={0.4} />
      </Sequence>

      <EditorialBrackets color={COLORS.accent} />
      <FilmGrainOverlay />
    </AbsoluteFill>
  );
};
