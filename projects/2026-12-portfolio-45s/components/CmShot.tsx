import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_SANS } from '../assets/assets';

export type CmTreatment = 'horizon' | 'bloom' | 'rise' | 'none';

export interface CmShotProps {
  src: string;
  /** Source-clip offset in output frames (60fps). Clips are 24fps / 5.97s. */
  startFrom?: number;
  /** One Japanese genre word (no English micro-labels). */
  genre?: string;
  /** Headline lines (1–2 short lines). */
  lines?: string[];
  accent?: string;
  /**
   * Camera-coupled type reveal, so each shot has its own treatment instead of one template:
   * - horizon: lines unmask upward from a horizon line and keep drifting with the forward flight
   * - bloom:   a headlight/exposure bloom sweeps L->R and leaves the headline behind it
   * - rise:    lines rise out of a mask at crane speed and keep climbing with the camera
   */
  treatment?: CmTreatment;
  /** Scrim tint as "r,g,b". */
  tint?: string;
}

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/**
 * Single-clip CM shot. Fixed 1.0 framing (client rule: no zoom bounce). No badges, rules, pills
 * or English labels: hierarchy comes from size and weight only. Copy sits at ~58–72% height,
 * clear of the top 8% and bottom 20% platform-UI zones, on a local soft gradient (no boxes).
 */
export const CmShot: React.FC<CmShotProps> = ({
  src,
  startFrom = 0,
  genre,
  lines = [],
  accent = '#FFFFFF',
  treatment = 'none',
  tint = '10,10,14',
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const hasCopy = treatment !== 'none' && lines.length > 0;

  // Continuous drift so the type travels with the camera instead of sitting dead on top of it.
  const drift =
    treatment === 'horizon'
      ? interpolate(frame, [0, durationInFrames], [24, -28], clamp)
      : treatment === 'rise'
        ? interpolate(frame, [0, durationInFrames], [30, -46], clamp)
        : 0;

  const lineReveal = (i: number): React.CSSProperties => {
    if (treatment === 'horizon') {
      const p = interpolate(frame, [10 + i * 8, 34 + i * 8], [100, 0], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
      return { clipPath: `inset(0 0 ${p}% 0)`, transform: `translateY(${p * 0.5}px)` };
    }
    if (treatment === 'rise') {
      const sp = spring({ frame: Math.max(0, frame - 8 - i * 10), fps, config: { damping: 30, stiffness: 70, mass: 1.1 } });
      return { transform: `translateY(${interpolate(sp, [0, 1], [110, 0])}%)` };
    }
    if (treatment === 'bloom') {
      const p = interpolate(frame, [14, 40], [100, 0], clamp);
      return { clipPath: `inset(0 ${p}% 0 0)` };
    }
    return {};
  };

  // Bloom sweep position (0..1 across the frame) for the 'bloom' treatment
  const bloomX = interpolate(frame, [8, 44], [-0.3, 1.3], clamp);
  const bloomOpacity = interpolate(frame, [8, 18, 38, 52], [0, 0.85, 0.85, 0], clamp);

  const genreOpacity = interpolate(frame, [4, 16], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: `rgb(${tint})`, overflow: 'hidden' }}>
      <OffthreadVideo src={src} muted startFrom={startFrom} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />

      {hasCopy && (
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, rgba(${tint},0) 42%, rgba(${tint},0.62) 60%, rgba(${tint},0.7) 76%, rgba(${tint},0.25) 100%)`,
            pointerEvents: 'none',
          }}
        />
      )}

      {treatment === 'bloom' && (
        <AbsoluteFill
          style={{
            background: `linear-gradient(100deg, transparent ${bloomX * 100 - 28}%, rgba(255,236,200,0.9) ${bloomX * 100}%, transparent ${bloomX * 100 + 22}%)`,
            mixBlendMode: 'screen',
            opacity: bloomOpacity,
            pointerEvents: 'none',
          }}
        />
      )}

      {hasCopy && (
        <div
          style={{
            position: 'absolute',
            left: 72,
            right: 72,
            top: 1110,
            transform: `translateY(${drift}px)`,
          }}
        >
          {genre && (
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: accent,
                textShadow: '0 2px 14px rgba(0,0,0,0.7)',
                marginBottom: 18,
                opacity: genreOpacity,
              }}
            >
              {genre}
            </div>
          )}
          {lines.map((l, i) => (
            <div key={i} style={{ overflow: treatment === 'rise' ? 'hidden' : 'visible' }}>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 92,
                  fontWeight: 900,
                  lineHeight: 1.22,
                  letterSpacing: '0.01em',
                  color: '#FFFFFF',
                  textShadow: '0 6px 30px rgba(0,0,0,0.8)',
                  ...lineReveal(i),
                }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};
