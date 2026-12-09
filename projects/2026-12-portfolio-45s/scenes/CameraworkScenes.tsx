import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_SANS, MEDIA, TIMELINE } from '../assets/assets';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/**
 * Scene 07 — FPV Drone Travel PR (C1, 168f = 2.8s).
 * Bespoke wide-tracked upper-horizon typography drifting with the coastal bank.
 * Two-beat reveal, no tiny tag, no trailing period.
 */
export const Scene07Drone: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const driftX = interpolate(frame, [0, durationInFrames], [28, -32], clamp);
  const op1 = interpolate(frame, [6, 22], [0, 1], clamp);
  const op2 = interpolate(frame, [42, 60], [0, 1], clamp);
  const tracking = interpolate(frame, [6, 90], [0.22, 0.08], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0E0C0A', overflow: 'hidden' }}>
      <OffthreadVideo
        src={MEDIA.clipDrone}
        startFrom={TIMELINE.scene07Drone.startFrom}
        muted
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      {/* Upper-sky soft scrim */}
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, rgba(12,10,8,0.68) 0%, rgba(12,10,8,0.28) 28%, rgba(12,10,8,0) 50%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 72,
          right: 72,
          textAlign: 'center',
          fontFamily: FONT_SANS,
          color: '#FFFFFF',
          textShadow: '0 6px 28px rgba(0,0,0,0.82)',
          transform: `translateX(${driftX}px)`,
        }}
      >
        <div style={{ fontSize: 94, fontWeight: 900, letterSpacing: `${tracking}em`, lineHeight: 1.2, opacity: op1 }}>
          風を切る
        </div>
        <div
          style={{
            marginTop: 14,
            fontSize: 78,
            fontWeight: 900,
            letterSpacing: '0.12em',
            lineHeight: 1.2,
            color: '#F6C177',
            opacity: op2,
          }}
        >
          空の視点
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 08 — Architecture Breath Shot (C6, 114f = 1.9s).
 * Deliberate copy-free beat-cut breath between coastal FPV and automotive speed.
 */
export const Scene08Dolly: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#0C0D0F', overflow: 'hidden' }}>
    <OffthreadVideo
      src={MEDIA.clipDolly}
      startFrom={TIMELINE.scene08Dolly.startFrom}
      muted
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  </AbsoluteFill>
);

/**
 * Scene 09 — Automotive CM (C4, 216f = 3.6s).
 * Skewed kinetic typography placed inside the dark upper tunnel arch (zero car/road clutter),
 * driven L->R by the tunnel-exit light bloom. Two-beat progression, no trailing period.
 */
export const Scene09Coupe: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bloomX = interpolate(frame, [6, 44], [-30, 130], clamp);
  const bloomOp = interpolate(frame, [6, 18, 38, 52], [0, 0.85, 0.85, 0], clamp);

  const s1 = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 18, stiffness: 220, mass: 0.75 } });
  const s2 = spring({ frame: Math.max(0, frame - 54), fps, config: { damping: 18, stiffness: 220, mass: 0.75 } });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0C0A0A', overflow: 'hidden' }}>
      <OffthreadVideo
        src={MEDIA.clipCoupe}
        startFrom={TIMELINE.scene09Coupe.startFrom}
        muted
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      {/* Upper tunnel-arch contrast scrim */}
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, rgba(10,10,12,0.72) 0%, rgba(10,10,12,0.32) 32%, rgba(10,10,12,0) 56%)',
          pointerEvents: 'none',
        }}
      />
      {/* Tunnel-exit light bloom */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(100deg, transparent ${bloomX - 24}%, rgba(255,232,190,0.88) ${bloomX}%, transparent ${bloomX + 20}%)`,
          mixBlendMode: 'screen',
          opacity: bloomOp,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 260,
          left: 76,
          right: 76,
          fontFamily: FONT_SANS,
          fontStyle: 'italic',
          color: '#FFFFFF',
          textShadow: '0 8px 32px rgba(0,0,0,0.88)',
        }}
      >
        <div
          style={{
            fontSize: 96,
            fontWeight: 900,
            lineHeight: 1.15,
            opacity: interpolate(frame, [10, 20], [0, 1], clamp),
            transform: `translateX(${interpolate(s1, [0, 1], [-120, 0])}px) skewX(-8deg)`,
          }}
        >
          光を抜けて
        </div>
        <div
          style={{
            marginTop: 12,
            marginLeft: 120,
            fontSize: 108,
            fontWeight: 900,
            lineHeight: 1.15,
            color: '#FF7A59',
            opacity: interpolate(frame, [54, 66], [0, 1], clamp),
            transform: `translateX(${interpolate(s2, [0, 1], [140, 0])}px) skewX(-8deg)`,
          }}
        >
          加速する
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 10 — Corporate / Real-Estate Crane VP (C2, 216f = 3.6s).
 * Unclipped rising typography (zero overflow:hidden clipping) gliding smoothly upward
 * alongside the illuminated glass towers over a clean local dark gradient.
 */
export const Scene10Crane: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const rise1 = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 26, stiffness: 110, mass: 1 } });
  const rise2 = spring({ frame: Math.max(0, frame - 52), fps, config: { damping: 26, stiffness: 110, mass: 1 } });
  const craneLift = interpolate(frame, [0, durationInFrames], [20, -34], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: '#080B12', overflow: 'hidden' }}>
      <OffthreadVideo
        src={MEDIA.clipCrane}
        startFrom={TIMELINE.scene10Crane.startFrom}
        muted
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(8,11,18,0.18) 0%, rgba(8,11,18,0) 44%, rgba(8,11,18,0.78) 64%, rgba(8,11,18,0.88) 82%, rgba(8,11,18,0.5) 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          top: 1090,
          fontFamily: FONT_SANS,
          color: '#FFFFFF',
          textShadow: '0 6px 30px rgba(0,0,0,0.88)',
          transform: `translateY(${craneLift}px)`,
        }}
      >
        <div
          style={{
            fontSize: 92,
            fontWeight: 900,
            lineHeight: 1.24,
            opacity: interpolate(frame, [8, 22], [0, 1], clamp),
            transform: `translateY(${interpolate(rise1, [0, 1], [40, 0])}px)`,
          }}
        >
          街の輪郭を
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 96,
            fontWeight: 900,
            lineHeight: 1.24,
            color: '#9CC8FF',
            opacity: interpolate(frame, [52, 68], [0, 1], clamp),
            transform: `translateY(${interpolate(rise2, [0, 1], [40, 0])}px)`,
          }}
        >
          描き変える
        </div>
      </div>
    </AbsoluteFill>
  );
};
