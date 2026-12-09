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
 * Scene 05 — Luxury Watch CM (C3 180° orbit skeleton watch, 258f = 4.3s).
 * Precision horology reticle (curved bezel arc + 24 radial ticks) sweeps in sync with
 * the gold specular glint; enlarged mobile-legible callouts; clean luxury headline.
 */
export const Scene05Gadget: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reticleSweep = interpolate(frame, [10, 56], [1, 0], clamp);
  const draw1 = interpolate(frame, [20, 52], [1, 0], clamp);
  const label1Opacity = interpolate(frame, [26, 46], [0, 1], clamp);
  const draw2 = interpolate(frame, [46, 78], [1, 0], clamp);
  const label2Opacity = interpolate(frame, [52, 72], [0, 1], clamp);

  const glintX = interpolate(frame, [40, 180], [-25, 125], clamp);

  const titleSpring = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 22, stiffness: 150, mass: 0.9 },
  });
  const titleY = interpolate(titleSpring, [0, 1], [36, 0]);
  const titleOpacity = interpolate(frame, [36, 56], [0, 1], clamp);

  const cx = 540;
  const cy = 910;
  const r = 326;
  const circ = 2 * Math.PI * r;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0B0E', overflow: 'hidden' }}>
      <OffthreadVideo
        src={MEDIA.clipWatch}
        startFrom={TIMELINE.scene05Product.startFrom}
        muted
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />

      {/* Smooth obsidian gradient for crisp bottom headline legibility */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(8,10,14,0.28) 0%, rgba(8,10,14,0) 26%, rgba(8,10,14,0) 54%, rgba(8,10,14,0.82) 72%, rgba(8,10,14,0.92) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Gold specular glint sweeping across the watch */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(115deg, transparent ${glintX - 14}%, rgba(255,232,190,0.34) ${glintX}%, transparent ${glintX + 12}%)`,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
        }}
      />

      {/* Horology Precision Reticle + Callout Leader Lines */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {/* Curved bezel arc */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="rgba(230, 167, 74, 0.55)"
          strokeWidth={2}
          strokeDasharray={circ}
          strokeDashoffset={circ * reticleSweep}
          transform={`rotate(-90 ${cx} ${cy})`}
        />
        {/* 24 precision radial ticks */}
        {Array.from({ length: 24 }).map((_, i) => {
          const deg = i * 15;
          const rad = (deg * Math.PI) / 180;
          const inner = i % 2 === 0 ? r + 8 : r + 14;
          const outer = i % 2 === 0 ? r + 26 : r + 22;
          const tickOp = interpolate(frame, [14 + i * 1.4, 24 + i * 1.4], [0, i % 2 === 0 ? 0.75 : 0.4], clamp);
          return (
            <line
              key={i}
              x1={cx + Math.cos(rad) * inner}
              y1={cy + Math.sin(rad) * inner}
              x2={cx + Math.cos(rad) * outer}
              y2={cy + Math.sin(rad) * outer}
              stroke="#E6A74A"
              strokeWidth={i % 2 === 0 ? 2.5 : 1.5}
              opacity={tickOp}
            />
          );
        })}

        {/* Callout 1: Skeleton movement */}
        <circle cx={360} cy={800} r={8} fill="#E6A74A" opacity={1 - draw1} />
        <circle cx={360} cy={800} r={18} fill="none" stroke="#E6A74A" strokeWidth={2} opacity={(1 - draw1) * 0.45} />
        <polyline
          points="360,800 260,360 72,360"
          fill="none"
          stroke="#E6A74A"
          strokeWidth={3}
          strokeDasharray={720}
          strokeDashoffset={720 * draw1}
        />

        {/* Callout 2: Sapphire crystal / bezel */}
        <circle cx={815} cy={610} r={8} fill="#E6A74A" opacity={1 - draw2} />
        <circle cx={815} cy={610} r={18} fill="none" stroke="#E6A74A" strokeWidth={2} opacity={(1 - draw2) * 0.45} />
        <polyline
          points="815,610 880,360 1008,360"
          fill="none"
          stroke="#E6A74A"
          strokeWidth={3}
          strokeDasharray={440}
          strokeDashoffset={440 * draw2}
        />
      </svg>

      {/* Enlarged mobile-legible spec readouts in clean black upper space */}
      <div style={{ position: 'absolute', top: 215, left: 72, opacity: label1Opacity }}>
        <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 700, letterSpacing: '0.06em', color: '#E6A74A' }}>
          スケルトン機構
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.08,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          28,800振動
        </div>
      </div>

      <div style={{ position: 'absolute', top: 215, right: 72, textAlign: 'right', opacity: label2Opacity }}>
        <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 700, letterSpacing: '0.06em', color: '#E6A74A' }}>
          サファイアガラス
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.08,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          42mm
        </div>
      </div>

      {/* Bottom luxury headline (no tiny tag, no trailing period) */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          bottom: 390,
          textAlign: 'center',
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 88,
            fontWeight: 900,
            lineHeight: 1.24,
            letterSpacing: '0.04em',
            color: '#FFFFFF',
            textShadow: '0 6px 28px rgba(0,0,0,0.85)',
          }}
        >
          秒針に、美学を宿す
        </div>
      </div>
    </AbsoluteFill>
  );
};
