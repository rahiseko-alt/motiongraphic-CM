import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_SANS } from '../assets/assets';

export const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_EXPO = Easing.bezier(0.7, 0, 0.84, 0);
export const EASE_IN_OUT_CUBIC = Easing.bezier(0.65, 0, 0.35, 1);

export interface CaptionPhrase {
  text: string;
  startFrame: number;
  endFrame: number;
  highlight?: boolean;
}

/**
 * Editorial Masked Kinetic Caption with BOTH masked entrance AND masked exit
 * (zero 0-frame hard pop-off), strict 9:16 safe zone (bottom >= 360px, right >= 164px),
 * and high luminance contrast (4:2:0-safe).
 */
export const EditorialCaption: React.FC<{
  phrases: CaptionPhrase[];
  bottom?: number;
  fontSize?: number;
  beatPulse?: number;
}> = ({ phrases, bottom = 360, fontSize = 66, beatPulse = 0 }) => {
  const frame = useCurrentFrame();

  const active = phrases.find((p) => frame >= p.startFrame && frame < p.endFrame);
  if (!active) return null;

  const localF = frame - active.startFrame;
  const remainF = active.endFrame - frame;

  const enterP = interpolate(localF, [0, 11], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitP = interpolate(remainF, [0, 8], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const enterY = interpolate(enterP, [0, 1], [90, 0]);
  const exitY = interpolate(exitP, [0, 1], [-86, 0]);
  const translateY = remainF < 8 ? exitY : enterY;
  const scale = active.highlight ? 1 + beatPulse * 0.028 : 1;
  const tracking = interpolate(enterP, [0, 1], [0.06, -0.01]);

  return (
    <div
      style={{
        position: 'absolute',
        left: 68,
        right: 164,
        bottom,
        display: 'flex',
        justifyContent: 'flex-start',
        pointerEvents: 'none',
      }}
    >
      <div style={{ overflow: 'hidden', padding: '4px 0' }}>
        <div
          style={{
            display: 'inline-block',
            fontFamily: FONT_SANS,
            fontSize,
            fontWeight: 900,
            lineHeight: 1.18,
            letterSpacing: `${tracking}em`,
            color: COLORS.white,
            backgroundColor: active.highlight ? COLORS.accent : 'rgba(11, 11, 13, 0.78)',
            padding: active.highlight ? '10px 26px' : '8px 22px',
            transform: `translateY(${translateY}px) scale(${scale})`,
            transformOrigin: 'left center',
          }}
        >
          {active.text}
        </div>
      </div>
    </div>
  );
};

/**
 * Velocity-Matched Whip-Zoom Camera Rig:
 * Decelerates smoothly on scene entry (first 14f) and accelerates out on exit (last 8f)
 * with restrained optical blur for true 60fps continuity across worlds.
 */
export const WhipZoomCamera: React.FC<{
  durationInFrames: number;
  baseScale?: number;
  baseY?: number;
  enterWhip?: boolean;
  exitWhip?: boolean;
  children: React.ReactNode;
}> = ({
  durationInFrames,
  baseScale = 1,
  baseY = 0,
  enterWhip = true,
  exitWhip = true,
  children,
}) => {
  const frame = useCurrentFrame();

  let scaleBoost = 0;
  let blurPx = 0;

  if (enterWhip && frame < 14) {
    const p = interpolate(frame, [0, 14], [0, 1], {
      easing: EASE_OUT_EXPO,
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    scaleBoost += interpolate(p, [0, 1], [0.16, 0]);
    blurPx = Math.max(blurPx, interpolate(p, [0, 1], [6, 0]));
  }

  const exitStart = durationInFrames - 8;
  if (exitWhip && frame >= exitStart) {
    const p = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
      easing: EASE_IN_EXPO,
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    scaleBoost += interpolate(p, [0, 1], [0, 0.16]);
    blurPx = Math.max(blurPx, interpolate(p, [0, 1], [0, 6]));
  }

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${baseScale + scaleBoost}) translateY(${baseY}px)`,
        filter: blurPx > 0.25 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Real SVG feTurbulence subtle 35mm film grain (unifies all 4 visual worlds tactilely).
 */
export const CinemaGrain: React.FC<{ opacity?: number }> = ({ opacity = 0.04 }) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 4) % 24;

  return (
    <svg
      width={1080}
      height={1920}
      style={{
        position: 'absolute',
        inset: 0,
        opacity,
        mixBlendMode: 'overlay',
        pointerEvents: 'none',
      }}
    >
      <filter id={`grain-${seed}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" seed={seed} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#grain-${seed})`} />
    </svg>
  );
};

/**
 * Clean 3px ivory/obsidian progress line at the very bottom edge (avoids 4:2:0 red bleed).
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
        height: 3,
        backgroundColor: 'rgba(245, 243, 238, 0.14)',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          backgroundColor: COLORS.white,
        }}
      />
    </div>
  );
};
