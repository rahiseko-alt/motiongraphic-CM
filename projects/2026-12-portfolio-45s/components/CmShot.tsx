import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_SANS, FONT_SERIF } from '../assets/assets';

export interface CmShotProps {
  src: string;
  /** Source-clip offset in output frames (60fps). Clips are 24fps / 5.97s. */
  startFrom?: number;
  /** Small top-left genre badge, e.g. "DRONE / TRAVEL CM". */
  badge: string;
  /** Top-right technique tag, e.g. "FPV TRACKING". */
  technique: string;
  /** Headline lines (1–2 short lines). */
  lines: string[];
  /** Supporting genre line under the accent bar. */
  sub: string;
  accent: string;
  /** Where the copy block sits so it never covers the subject. */
  copyPosition?: 'bottom' | 'top';
  serif?: boolean;
  /** Scrim tint as "r,g,b". */
  tint?: string;
}

/**
 * Generic single-clip CM shot: fixed 1.0 framing (no zoom bounce), editorial badge row,
 * headline that rises in on a damped spring, accent bar that draws left->right.
 * Used for the Pro Camerawork pack (C1–C6) so every new clip shares one typographic system.
 */
export const CmShot: React.FC<CmShotProps> = ({
  src,
  startFrom = 0,
  badge,
  technique,
  lines,
  sub,
  accent,
  copyPosition = 'bottom',
  serif = false,
  tint = '10,10,14',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rise = spring({ frame: Math.max(0, frame - 16), fps, config: { damping: 24, stiffness: 130, mass: 0.9 } });
  const copyY = interpolate(rise, [0, 1], [30, 0]);
  const copyOpacity = interpolate(frame, [16, 34], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const barScale = interpolate(frame, [28, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subOpacity = interpolate(frame, [40, 58], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const badgeOpacity = interpolate(frame, [6, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const scrim =
    copyPosition === 'bottom'
      ? `linear-gradient(180deg, rgba(${tint},0.34) 0%, rgba(${tint},0) 22%, rgba(${tint},0) 58%, rgba(${tint},0.86) 100%)`
      : `linear-gradient(180deg, rgba(${tint},0.82) 0%, rgba(${tint},0.35) 34%, rgba(${tint},0) 52%, rgba(${tint},0) 82%, rgba(${tint},0.4) 100%)`;

  const copyStyle: React.CSSProperties =
    copyPosition === 'bottom'
      ? { position: 'absolute', left: 68, right: 68, bottom: 225 }
      : { position: 'absolute', left: 68, right: 68, top: 200 };

  return (
    <AbsoluteFill style={{ backgroundColor: `rgb(${tint})`, overflow: 'hidden' }}>
      <OffthreadVideo src={src} muted startFrom={startFrom} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />

      <AbsoluteFill style={{ background: scrim, pointerEvents: 'none' }} />

      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 64,
          right: 64,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: badgeOpacity,
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ width: 6, height: 26, backgroundColor: accent }} />
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '0.22em',
              color: '#FFFFFF',
              textShadow: '0 2px 10px rgba(0,0,0,0.65)',
            }}
          >
            {badge}
          </span>
        </span>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.16em',
            color: accent,
            textShadow: '0 2px 10px rgba(0,0,0,0.7)',
          }}
        >
          {technique}
        </span>
      </div>

      <div style={{ ...copyStyle, opacity: copyOpacity, transform: `translateY(${copyY}px)` }}>
        <div
          style={{
            fontFamily: serif ? FONT_SERIF : FONT_SANS,
            fontSize: serif ? 70 : 76,
            fontWeight: 900,
            lineHeight: 1.28,
            letterSpacing: serif ? '0.06em' : '0.02em',
            color: '#FFFFFF',
            textShadow: '0 6px 26px rgba(0,0,0,0.78)',
          }}
        >
          {lines.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
        <div
          style={{
            marginTop: 22,
            width: 320,
            height: 4,
            backgroundColor: accent,
            transformOrigin: 'left center',
            transform: `scaleX(${barScale})`,
          }}
        />
        <div
          style={{
            marginTop: 20,
            opacity: subOpacity,
            fontFamily: FONT_SANS,
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: '0.1em',
            color: '#ECEDEF',
            textShadow: '0 2px 12px rgba(0,0,0,0.75)',
          }}
        >
          {sub}
        </div>
      </div>
    </AbsoluteFill>
  );
};
