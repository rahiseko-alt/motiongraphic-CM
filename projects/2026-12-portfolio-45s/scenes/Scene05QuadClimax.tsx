import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONT_SANS, MEDIA } from '../assets/assets';

interface QuadItem {
  src: string;
  label: string;
  delay: number;
}

const QuadGridPage: React.FC<{ items: QuadItem[]; bannerText?: string }> = ({ items, bannerText }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bannerSpring = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: { damping: 18, stiffness: 200, mass: 0.8 },
  });
  const bannerOpacity = interpolate(frame, [66, 82], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: '1fr 1fr',
          width: '100%',
          height: '100%',
          gap: 8,
          padding: 8,
          boxSizing: 'border-box',
        }}
      >
        {items.map((item) => {
          const opacity = interpolate(frame, [item.delay, item.delay + 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={item.label}
              style={{
                position: 'relative',
                overflow: 'hidden',
                borderRadius: 10,
                backgroundColor: '#141519',
                opacity,
              }}
            >
              <OffthreadVideo
                src={item.src}
                muted
                startFrom={30}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 16,
                  top: 16,
                  padding: '6px 14px',
                  borderRadius: 6,
                  backgroundColor: 'rgba(11, 11, 13, 0.78)',
                  border: '1px solid rgba(255,255,255,0.22)',
                  fontFamily: FONT_SANS,
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                  color: '#FFFFFF',
                }}
              >
                {item.label}
              </div>
            </div>
          );
        })}
      </div>

      {bannerText && (
        <div
          style={{
            position: 'absolute',
            left: 56,
            right: 56,
            top: '50%',
            transform: `translateY(-50%) scale(${interpolate(bannerSpring, [0, 1], [0.92, 1])})`,
            opacity: bannerOpacity,
            display: 'flex',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              padding: '22px 44px',
              borderRadius: 14,
              backgroundColor: 'rgba(11, 11, 13, 0.92)',
              border: '3px solid #E6A74A',
              boxShadow: '0 14px 44px rgba(0,0,0,0.75)',
              fontFamily: FONT_SANS,
              fontSize: 56,
              fontWeight: 900,
              letterSpacing: '0.04em',
              color: '#FFFFFF',
              textAlign: 'center',
            }}
          >
            {bannerText}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/**
 * Scene 09 — 8-World Double 2x2 Quad-Grid Climax (414f = 6.9s).
 * Displays all 8 distinct portfolio worlds across two crisp 2x2 grids
 * with zero clip overlap, steady 1.0 framing, and zero noisy SFX.
 */
export const Scene05QuadClimax: React.FC = () => {
  const page1: QuadItem[] = [
    { src: MEDIA.clipSerum, label: 'COSMETICS', delay: 0 },
    { src: MEDIA.clipLive, label: 'VARIETY', delay: 14 },
    { src: MEDIA.clipLatte, label: 'FOOD CM', delay: 28 },
    { src: MEDIA.clipAnime, label: 'ANIME / IP', delay: 42 },
  ];

  const page2: QuadItem[] = [
    { src: MEDIA.clipHeadphones, label: 'TECH CM', delay: 0 },
    { src: MEDIA.clipClay, label: '3D SNS', delay: 14 },
    { src: MEDIA.clipWalk, label: 'BRAND VP', delay: 28 },
    { src: MEDIA.clipRunner, label: 'SPORTS CM', delay: 42 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <Sequence from={0} durationInFrames={207}>
        <QuadGridPage items={page1} />
      </Sequence>
      <Sequence from={207} durationInFrames={207}>
        <QuadGridPage items={page2} bannerText="全ジャンル、お任せください。" />
      </Sequence>
    </AbsoluteFill>
  );
};
