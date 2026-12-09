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

interface Tile {
  src: string;
  startFrom: number;
}

const BEAT = 60 / (126 / 60); // 28.57f @ 126 BPM
const PAGE_A_END = Math.round(BEAT * 2); // 57
const PAGE_B_END = Math.round(BEAT * 4); // 114
/** Local frame where the payoff line slams in (BGM stops ~0.4s before; see Composition). */
export const CLIMAX_SLAM_FRAME = Math.round(BEAT * 5); // 143

/** Every cell is filled and playing from frame 0: no empty black quadrants. */
const Grid: React.FC<{ tiles: Tile[]; cols: number; rows: number; dim?: number; slideX?: number }> = ({
  tiles,
  cols,
  rows,
  dim = 1,
  slideX = 0,
}) => (
  <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        width: '100%',
        height: '100%',
        gap: 8,
        padding: 4,
        boxSizing: 'border-box',
        filter: `brightness(${dim})`,
        transform: `translateX(${slideX}px)`,
      }}
    >
      {tiles.map((t, i) => (
        <div key={i} style={{ position: 'relative', overflow: 'hidden' }}>
          <OffthreadVideo src={t.src} muted startFrom={t.startFrom} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

const pageA: Tile[] = [
  { src: MEDIA.clipPerfume, startFrom: 90 },
  { src: MEDIA.clipLive, startFrom: 50 },
  { src: MEDIA.clipDrone, startFrom: 210 },
  { src: MEDIA.clipAnime, startFrom: 50 },
];
const pageB: Tile[] = [
  { src: MEDIA.clipWatch, startFrom: 30 },
  { src: MEDIA.clipClay, startFrom: 50 },
  { src: MEDIA.clipCoupe, startFrom: 48 },
  { src: MEDIA.clipMatcha, startFrom: 120 },
];
const wall: Tile[] = [
  { src: MEDIA.clipPerfume, startFrom: 60 },
  { src: MEDIA.clipLive, startFrom: 50 },
  { src: MEDIA.clipWatch, startFrom: 30 },
  { src: MEDIA.clipAnime, startFrom: 50 },
  { src: MEDIA.clipCrane, startFrom: 90 },
  { src: MEDIA.clipClay, startFrom: 50 },
  { src: MEDIA.clipCoupe, startFrom: 24 },
  { src: MEDIA.clipMatcha, startFrom: 120 },
];

const PageBSlide: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = spring({ frame, fps, config: { damping: 20, stiffness: 280, mass: 0.7 } });
  return <Grid tiles={pageB} cols={2} rows={2} slideX={interpolate(sp, [0, 1], [120, 0])} />;
};

const WallWithStatement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - (CLIMAX_SLAM_FRAME - PAGE_B_END);
  const slam = spring({ frame: Math.max(0, local), fps, config: { damping: 14, stiffness: 260, mass: 0.7 } });
  const dim = interpolate(local, [-4, 6], [1, 0.24], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scrimOp = interpolate(local, [-2, 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const textOpacity = interpolate(local, [0, 4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill>
      <Grid tiles={wall} cols={2} rows={4} dim={dim} />
      {/* Deep radial scrim behind the lockup so mobile contrast exceeds 10:1 */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 960px 560px at 50% 50%, rgba(11,11,13,0.84) 0%, rgba(11,11,13,0.52) 60%, rgba(11,11,13,0.18) 100%)',
          opacity: scrimOp,
          pointerEvents: 'none',
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          opacity: textOpacity,
          transform: `scale(${interpolate(slam, [0, 1], [1.18, 1])})`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontWeight: 900,
            color: '#FFFFFF',
            textAlign: 'center',
            lineHeight: 1.2,
            textShadow: '0 8px 40px rgba(0,0,0,0.95)',
          }}
        >
          <div style={{ fontSize: 122 }}>全ジャンル、</div>
          <div style={{ fontSize: 108, color: COLORS.amber }}>お任せください</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Scene 11 — Climax (396f = 6.6s), cut on the 126 BPM grid:
 * beat 0-2: 2x2 page A, beat 2-4: 2x2 page B (beat slide), beat 4+: all 8 worlds as one wall,
 * BGM stops for ~0.4s, then the payoff lockup slams in over a deep radial contrast scrim.
 */
export const Scene05QuadClimax: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
    <Sequence from={0} durationInFrames={PAGE_A_END}>
      <Grid tiles={pageA} cols={2} rows={2} />
    </Sequence>
    <Sequence from={PAGE_A_END} durationInFrames={PAGE_B_END - PAGE_A_END}>
      <PageBSlide />
    </Sequence>
    <Sequence from={PAGE_B_END}>
      <WallWithStatement />
    </Sequence>
  </AbsoluteFill>
);
