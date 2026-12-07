import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_SANS, MEDIA } from '../assets/assets';
import { EASE_OUT_EXPO } from '../components/EditorialChrome';

/**
 * Scene 01 (0.0s - 1.8s / 108f): Instant Visual Shock Hook
 * Frame 0 hits immediately with real luxury serum macro -> 3-world snap match-cuts -> editorial title slam.
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Masked title slam at f84 - f108
  const slamP = interpolate(frame, [84, 96], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lineY = interpolate(slamP, [0, 1], [110, 0]);

  const zoom =
    frame < 30
      ? interpolate(frame, [0, 30], [1.14, 1.04], { easing: EASE_OUT_EXPO })
      : 1.03;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {frame < 30 && (
        <OffthreadVideo
          src={MEDIA.clipSerum}
          startFrom={110}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.18) saturate(1.22)',
            transform: `scale(${zoom})`,
          }}
        />
      )}

      {frame >= 30 && frame < 48 && (
        <OffthreadVideo
          src={MEDIA.clipLive}
          startFrom={95}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.08)' }}
        />
      )}

      {frame >= 48 && frame < 66 && (
        <OffthreadVideo
          src={MEDIA.clipAnime}
          startFrom={120}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.06)' }}
        />
      )}

      {frame >= 66 && frame < 84 && (
        <OffthreadVideo
          src={MEDIA.clipClay}
          startFrom={95}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.08)' }}
        />
      )}

      {frame >= 84 && (
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.black,
            justifyContent: 'center',
            alignItems: 'flex-start',
            padding: '0 80px',
          }}
        >
          <div style={{ overflow: 'hidden' }}>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 92,
                fontWeight: 900,
                color: COLORS.white,
                lineHeight: 1.08,
                letterSpacing: '-0.02em',
                transform: `translateY(${lineY}px)`,
              }}
            >
              1秒で、
            </div>
          </div>
          <div style={{ overflow: 'hidden', marginTop: 14 }}>
            <div
              style={{
                display: 'inline-block',
                fontFamily: FONT_SANS,
                fontSize: 96,
                fontWeight: 900,
                color: COLORS.white,
                backgroundColor: COLORS.accent,
                padding: '10px 28px',
                lineHeight: 1.08,
                letterSpacing: '-0.02em',
                transform: `translateY(${lineY}px)`,
              }}
            >
              視線を奪う
            </div>
          </div>
        </AbsoluteFill>
      )}

      <Sequence from={0} durationInFrames={16}>
        <Audio src={MEDIA.sfxShutter} volume={0.8} />
      </Sequence>
      <Sequence from={30} durationInFrames={14}>
        <Audio src={MEDIA.sfxShutter} volume={0.7} />
      </Sequence>
      <Sequence from={48} durationInFrames={14}>
        <Audio src={MEDIA.sfxShutter} volume={0.7} />
      </Sequence>
      <Sequence from={66} durationInFrames={14}>
        <Audio src={MEDIA.sfxShutter} volume={0.7} />
      </Sequence>
      <Sequence from={84} durationInFrames={20}>
        <Audio src={MEDIA.sfxWhoosh} volume={0.75} />
      </Sequence>
    </AbsoluteFill>
  );
};
