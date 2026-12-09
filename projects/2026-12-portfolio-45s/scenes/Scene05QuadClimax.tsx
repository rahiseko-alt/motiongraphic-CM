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
  startFrom: number;
}

const QuadGridPage: React.FC<{ items: QuadItem[]; bannerText?: string }> = ({ items, bannerText }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bannerSpring = spring({
    frame: Math.max(0, frame - 44),
    fps,
    config: { damping: 18, stiffness: 200, mass: 0.8 },
  });
  const bannerOpacity = interpolate(frame, [44, 58], [0, 1], {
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
                startFrom={item.startFrom}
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
 * Scene 11 — 8-World Double 2x2 Quad-Grid Climax (270f = 4.5s).
 * Displays all 8 distinct portfolio worlds across two crisp 2x2 grids
 * with zero clip overlap, steady 1.0 framing, and zero noisy SFX.
 */
export const Scene05QuadClimax: React.FC = () => {
  const page1: QuadItem[] = [
    { src: MEDIA.clipPerfume, label: 'COSMETICS', delay: 0, startFrom: 90 },
    { src: MEDIA.clipLive, label: 'VARIETY', delay: 10, startFrom: 50 },
    { src: MEDIA.clipDrone, label: 'TRAVEL PR', delay: 20, startFrom: 150 },
    { src: MEDIA.clipAnime, label: 'ANIME / IP', delay: 30, startFrom: 50 },
  ];

  const page2: QuadItem[] = [
    { src: MEDIA.clipWatch, label: 'LUXURY CM', delay: 0, startFrom: 30 },
    { src: MEDIA.clipClay, label: '3D SNS', delay: 10, startFrom: 50 },
    { src: MEDIA.clipCoupe, label: 'AUTO CM', delay: 20, startFrom: 48 },
    { src: MEDIA.clipMatcha, label: 'FOOD CM', delay: 30, startFrom: 120 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <Sequence from={0} durationInFrames={135}>
        <QuadGridPage items={page1} />
      </Sequence>
      <Sequence from={135} durationInFrames={135}>
        <QuadGridPage items={page2} bannerText="全ジャンル、お任せください。" />
      </Sequence>
    </AbsoluteFill>
  );
};
