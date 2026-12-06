import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import clip02 from '../assets/clip02_anime_girl.mp4';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';

export const Scene02AnimeGirl: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeIn = spring({ frame: frame - 8, fps, config: SPRING_PRESETS.snappy });
  const titleIn = spring({ frame: frame - 24, fps, config: SPRING_PRESETS.hero });
  const subIn = spring({ frame: frame - 40, fps, config: SPRING_PRESETS.snappy });
  const fadeOut = interpolate(frame, [332, 358], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fontStack = '"Noto Sans JP", "Yu Gothic UI", sans-serif';

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B1320' }}>
      <OffthreadVideo
        src={clip02}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Crisp sky-toned vignette for native title legibility */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(8,18,36,0.28) 0%, rgba(8,18,36,0) 22%, rgba(8,18,36,0) 64%, rgba(8,18,36,0.74) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top badge */}
      <div
        style={{
          position: 'absolute',
          top: 84,
          left: 60,
          opacity: badgeIn * fadeOut,
          transform: `translateY(${interpolate(badgeIn, [0, 1], [-18, 0])}px)`,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '14px 28px',
          borderRadius: 999,
          backgroundColor: 'rgba(14, 165, 233, 0.28)',
          border: '2px solid rgba(186, 230, 253, 0.55)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            backgroundColor: '#38BDF8',
          }}
        />
        <span
          style={{
            color: '#F8FAFC',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.06em',
            fontFamily: fontStack,
          }}
        >
          TEST 02 ・ イラスト×カメラ引き
        </span>
      </div>

      {/* Bottom kinetic caption */}
      <div
        style={{
          position: 'absolute',
          bottom: 168,
          left: 64,
          right: 64,
          opacity: fadeOut,
          fontFamily: fontStack,
        }}
      >
        <div
          style={{
            opacity: titleIn,
            transform: `translateY(${interpolate(titleIn, [0, 1], [48, 0])}px)`,
            color: '#FFFFFF',
            fontSize: 72,
            fontWeight: 900,
            lineHeight: 1.2,
            letterSpacing: '0.02em',
            textShadow: '0 8px 28px rgba(0, 0, 0, 0.45)',
          }}
        >
          一枚絵が、
          <br />
          そのまま動き出す。
        </div>
        <div
          style={{
            marginTop: 18,
            opacity: subIn,
            transform: `translateY(${interpolate(subIn, [0, 1], [24, 0])}px)`,
            color: '#BAE6FD',
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: '0.1em',
          }}
        >
          OMNI 1.2 FLASH ・ SLOW PULL-OUT
        </div>
      </div>
    </AbsoluteFill>
  );
};
