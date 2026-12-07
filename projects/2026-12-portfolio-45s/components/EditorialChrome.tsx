import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_SANS } from '../assets/assets';

export const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT_CUBIC = Easing.bezier(0.65, 0, 0.35, 1);

export interface CaptionPhrase {
  text: string;
  startFrame: number;
  endFrame: number;
  highlight?: boolean;
}

/**
 * Editorial Masked Kinetic Caption (9:16 mobile safe zone: bottom >= 350px).
 * Uses clean overflow-hidden baseline reveal + high luminance contrast.
 * Zero 4:2:0 red-on-black stroke bleed, zero rounded cards or badges.
 */
export const EditorialCaption: React.FC<{
  phrases: CaptionPhrase[];
  bottom?: number;
  fontSize?: number;
}> = ({ phrases, bottom = 350, fontSize = 66 }) => {
  const frame = useCurrentFrame();

  const active = phrases.find((p) => frame >= p.startFrame && frame < p.endFrame);
  if (!active) return null;

  const localF = frame - active.startFrame;
  const reveal = interpolate(localF, [0, 12], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(reveal, [0, 1], [84, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        left: 64,
        right: 164,
        bottom,
        display: 'flex',
        justifyContent: 'flex-start',
        pointerEvents: 'none',
      }}
    >
      <div style={{ overflow: 'hidden', padding: '6px 0' }}>
        <div
          style={{
            display: 'inline-block',
            fontFamily: FONT_SANS,
            fontSize,
            fontWeight: 900,
            lineHeight: 1.18,
            letterSpacing: '-0.015em',
            color: COLORS.white,
            backgroundColor: active.highlight ? COLORS.accent : 'rgba(11, 11, 13, 0.78)',
            padding: active.highlight ? '10px 26px' : '8px 22px',
            transform: `translateY(${translateY}px)`,
          }}
        >
          {active.text}
        </div>
      </div>
    </div>
  );
};

/**
 * 2-Stage Multi-Strip Editorial Shutter Wipe (Obsidian -> Vermilion -> Reveal).
 * Strictly eased with EASE_OUT_EXPO (zero linear motion).
 */
export const EditorialShutterIn: React.FC<{
  duration?: number;
  direction?: 'left' | 'up';
}> = ({ duration = 18, direction = 'left' }) => {
  const frame = useCurrentFrame();
  if (frame >= duration) return null;

  const p1 = interpolate(frame, [0, duration * 0.72], [0, 100], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const p2 = interpolate(frame, [duration * 0.22, duration], [0, 100], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (direction === 'up') {
    return (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.accent,
            transform: `translateY(${-p2}%)`,
          }}
        />
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.black,
            transform: `translateY(${-p1}%)`,
          }}
        />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.accent,
          transform: `translateX(${p2}%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.black,
          transform: `translateX(${p1}%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Clean 4px master progress line at the very bottom edge (subtle, zero clutter).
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
        height: 4,
        backgroundColor: 'rgba(245, 243, 238, 0.14)',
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
