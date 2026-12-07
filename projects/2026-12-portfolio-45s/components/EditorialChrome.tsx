import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../assets/assets';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';

export interface TelopPhrase {
  text: string;
  startFrame: number;
  endFrame: number;
  accent?: boolean;
}

/**
 * High-contrast YouTube-style kinetic telop with crisp 4:2:0-safe stroke/shadow.
 * Zero rounded card backgrounds or pill badges.
 */
export const YouTubeTelop: React.FC<{
  phrases: TelopPhrase[];
  bottom?: number;
  fontSize?: number;
}> = ({ phrases, bottom = 210, fontSize = 68 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = phrases.find((p) => frame >= p.startFrame && frame < p.endFrame);
  if (!active) return null;

  const localF = frame - active.startFrame;
  const pop = spring({
    frame: localF,
    fps,
    config: SPRING_PRESETS.pop,
  });

  const scale = interpolate(pop, [0, 1], [0.84, 1]);
  const translateY = interpolate(pop, [0, 1], [14, 0]);
  const fill = active.accent ? COLORS.accent : COLORS.white;

  return (
    <div
      style={{
        position: 'absolute',
        left: 56,
        right: 56,
        bottom,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transform: `translateY(${translateY}px) scale(${scale})`,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize,
          fontWeight: 900,
          lineHeight: 1.22,
          letterSpacing: '-0.02em',
          textAlign: 'center',
          color: fill,
          WebkitTextStroke: `12px ${COLORS.black}`,
          paintOrder: 'stroke fill',
          textShadow: '0 6px 0 rgba(11,11,13,0.92)',
        }}
      >
        {active.text}
      </div>
    </div>
  );
};

/**
 * Animated SVG editorial viewfinder corner brackets (sharp 0px corners, strokeDashoffset draw).
 */
export const EditorialBrackets: React.FC<{
  color?: string;
  inset?: number;
  drawFrames?: number;
}> = ({ color = COLORS.white, inset = 44, drawFrames = 18 }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, drawFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dashLen = 120;
  const offset = dashLen * (1 - progress);

  const corners: Array<{ x: number; y: number; dx: number; dy: number }> = [
    { x: inset, y: inset, dx: 1, dy: 1 },
    { x: 1080 - inset, y: inset, dx: -1, dy: 1 },
    { x: inset, y: 1920 - inset, dx: 1, dy: -1 },
    { x: 1080 - inset, y: 1920 - inset, dx: -1, dy: -1 },
  ];

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      {corners.map((c, idx) => (
        <path
          key={idx}
          d={`M ${c.x} ${c.y + c.dy * 48} L ${c.x} ${c.y} L ${c.x + c.dx * 48} ${c.y}`}
          fill="none"
          stroke={color}
          strokeWidth={3}
          strokeDasharray={dashLen}
          strokeDashoffset={offset}
          opacity={0.75}
        />
      ))}
    </svg>
  );
};

/**
 * Subtle deterministic 12fps film grain & vignette for unifying Flow & MG layers.
 */
export const FilmGrainOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.045 }) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 5);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity,
        mixBlendMode: 'overlay',
        backgroundImage: `radial-gradient(circle at ${(seed * 37) % 100}% ${(seed * 53) % 100}%, rgba(255,255,255,0.45) 0%, transparent 55%)`,
      }}
    />
  );
};

/**
 * Minimal sharp 4px timeline progress scrubber at the bottom edge (unifies the 45s editor motif).
 */
export const TimelineProgress: React.FC<{
  globalFrame: number;
  totalFrames: number;
}> = ({ globalFrame, totalFrames }) => {
  const pct = Math.min(100, Math.max(0, (globalFrame / totalFrames) * 100));
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 6,
        backgroundColor: 'rgba(245, 243, 238, 0.16)',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          backgroundColor: COLORS.accent,
        }}
      />
    </div>
  );
};
