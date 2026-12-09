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

/**
 * Scene 05 — Luxury Product CM (C3 180° orbit skeleton watch, 252f = 4.2s).
 * Precision SVG callout lines & spec readouts held in the clean black band above the
 * watch (per clip audit), pointing down to the movement and crown. Fixed 1.0 camera, zero zoom bounce, zero whoosh SFX.
 */
export const Scene05Gadget: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const draw1 = interpolate(frame, [20, 52], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const label1Opacity = interpolate(frame, [38, 56], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const draw2 = interpolate(frame, [50, 82], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const label2Opacity = interpolate(frame, [68, 86], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const label3Opacity = interpolate(frame, [92, 114], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const titleSpring = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 20, stiffness: 180, mass: 0.8 },
  });
  const titleX = interpolate(titleSpring, [0, 1], [-48, 0]);
  const titleOpacity = interpolate(frame, [28, 46], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0B0E', overflow: 'hidden' }}>
      <OffthreadVideo
        src={MEDIA.clipWatch}
        startFrom={TIMELINE.scene05Product.startFrom}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Bottom dark gradient for sharp product headline */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(8,10,14,0.22) 0%, rgba(8,10,14,0) 25%, rgba(8,10,14,0) 64%, rgba(8,10,14,0.88) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top genre label */}
      <div
        style={{
          position: 'absolute',
          top: 92,
          left: 64,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          opacity: interpolate(frame, [8, 24], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            backgroundColor: '#E6A74A',
            boxShadow: '0 0 12px #E6A74A',
          }}
        />
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.24em',
            color: '#E2E8F0',
          }}
        >
          PRODUCT / LUXURY CM
        </span>
      </div>

      {/* Precision SVG Callout Lines pointing down into the watch */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {/* Callout 1: Top-left label down to the skeleton movement */}
        <circle cx={360} cy={800} r={8} fill="#E6A74A" opacity={1 - draw1} />
        <circle cx={360} cy={800} r={18} fill="none" stroke="#E6A74A" strokeWidth={2} opacity={(1 - draw1) * 0.45} />
        <polyline
          points="360,800 260,330 72,330"
          fill="none"
          stroke="#E6A74A"
          strokeWidth={3}
          strokeDasharray={720}
          strokeDashoffset={720 * draw1}
        />

        {/* Callout 2: Top-right label down to the bezel / sapphire crystal */}
        <circle cx={815} cy={600} r={8} fill="#E6A74A" opacity={1 - draw2} />
        <circle cx={815} cy={600} r={18} fill="none" stroke="#E6A74A" strokeWidth={2} opacity={(1 - draw2) * 0.45} />
        <polyline
          points="815,600 880,330 1008,330"
          fill="none"
          stroke="#E6A74A"
          strokeWidth={3}
          strokeDasharray={420}
          strokeDashoffset={420 * draw2}
        />
      </svg>

      {/* Spec Readout 1 */}
      <div
        style={{
          position: 'absolute',
          top: 196,
          left: 72,
          opacity: label1Opacity,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.18em',
            color: '#E6A74A',
          }}
        >
          SKELETON MOVEMENT
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 52,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.05,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          28,800vph
        </div>
      </div>

      {/* Spec Readout 2 */}
      <div
        style={{
          position: 'absolute',
          top: 196,
          right: 72,
          textAlign: 'right',
          opacity: label2Opacity,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.18em',
            color: '#E6A74A',
          }}
        >
          SAPPHIRE CRYSTAL
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 52,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.05,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          42mm
        </div>
      </div>

      {/* Spec Chip 3 */}
      <div
        style={{
          position: 'absolute',
          top: 1270,
          right: 76,
          opacity: label3Opacity,
          padding: '12px 22px',
          borderRadius: 10,
          backgroundColor: 'rgba(11, 11, 13, 0.72)',
          border: '1px solid rgba(230, 167, 74, 0.55)',
          display: 'flex',
          alignItems: 'baseline',
          gap: 12,
        }}
      >
        <span style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 900, color: '#FFFFFF' }}>
          100m
        </span>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: '#94A3B8',
          }}
        >
          WATER RESIST
        </span>
      </div>

      {/* Bottom Product Headline */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          right: 68,
          bottom: 220,
          opacity: titleOpacity,
          transform: `translateX(${titleX}px)`,
        }}
      >
        <div
          style={{
            width: 84,
            height: 6,
            backgroundColor: '#E6A74A',
            marginBottom: 22,
          }}
        />
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 72,
            fontWeight: 900,
            lineHeight: 1.25,
            letterSpacing: '-0.01em',
            color: '#FFFFFF',
            textShadow: '0 6px 24px rgba(0,0,0,0.75)',
          }}
        >
          機能美を、
          <br />
          一瞬で伝える。
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_SANS,
            fontSize: 25,
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: '#94A3B8',
          }}
        >
          モーショングラフィックス × 時計 / ラグジュアリー製品CM
        </div>
      </div>
    </AbsoluteFill>
  );
};
