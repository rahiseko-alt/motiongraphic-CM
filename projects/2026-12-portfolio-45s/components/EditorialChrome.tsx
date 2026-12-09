import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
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
 * Authentic Japanese TV Variety Broadcast Telop (テレビのバラエティ番組風・三重袋文字テロップ)
 * - ZERO beat-pulsing throb! Crisp spring pop-in then rock-solid still.
 * - Multi-layered SVG strokeLinejoin="round" outlines + drop shadow (zero spiky miter artifacts).
 * - Normal phrases: Bold glossy white fill + crisp black broadcast outline + shadow.
 * - Highlight phrases: Vivid TV Variety Gold-Orange gradient fill + white inner rim + thick black outer border + shadow.
 */
export const EditorialCaption: React.FC<{
  phrases: CaptionPhrase[];
  bottom?: number;
  fontSize?: number;
  beatPulse?: number;
}> = ({ phrases, bottom = 330, fontSize = 76 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = phrases.find((p) => frame >= p.startFrame && frame < p.endFrame);
  if (!active) return null;

  const localF = frame - active.startFrame;
  const remainF = active.endFrame - frame;

  // Crisp variety pop-in (scale 0.74 -> 1.05 -> 1.0), then rock-solid still (NO beat throbbing!)
  const popSpring = spring({
    frame: localF,
    fps,
    config: { damping: 14, stiffness: 320, mass: 0.65 },
  });
  const enterScale = interpolate(popSpring, [0, 1], [0.74, 1.0]);
  const exitP = interpolate(remainF, [0, 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = remainF < 5 ? interpolate(exitP, [0, 1], [0.9, 1.0]) : enterScale;
  const opacity = remainF < 5 ? exitP : interpolate(localF, [0, 3], [0, 1], { extrapolateRight: 'clamp' });

  const isHi = Boolean(active.highlight);
  const effectiveSize = isHi ? Math.round(fontSize * 1.12) : fontSize;
  const gradId = isHi ? `telop-gold-${active.startFrame}` : `telop-white-${active.startFrame}`;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
      }}
    >
      <svg
        width={1040}
        height={effectiveSize * 2.1}
        viewBox={`0 0 1040 ${effectiveSize * 2.1}`}
        style={{ overflow: 'visible' }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            {isHi ? (
              <>
                <stop offset="0%" stopColor="#FFF86B" />
                <stop offset="52%" stopColor="#FFC800" />
                <stop offset="100%" stopColor="#FF7B00" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="75%" stopColor="#F8FAFF" />
                <stop offset="100%" stopColor="#E6ECF5" />
              </>
            )}
          </linearGradient>
        </defs>

        {/* Layer 1: Solid broadcast drop shadow */}
        <text
          x="520"
          y={effectiveSize * 1.25 + 8}
          textAnchor="middle"
          fontFamily={FONT_SANS}
          fontWeight="900"
          fontSize={effectiveSize}
          letterSpacing="-0.02em"
          fill="rgba(0,0,0,0.72)"
          stroke="rgba(0,0,0,0.72)"
          strokeWidth={isHi ? 24 : 20}
          strokeLinejoin="round"
          paintOrder="stroke fill"
        >
          {active.text}
        </text>

        {/* Layer 2: Thick outer black broadcast outline */}
        <text
          x="520"
          y={effectiveSize * 1.25}
          textAnchor="middle"
          fontFamily={FONT_SANS}
          fontWeight="900"
          fontSize={effectiveSize}
          letterSpacing="-0.02em"
          fill="#0D0D12"
          stroke="#0D0D12"
          strokeWidth={isHi ? 22 : 17}
          strokeLinejoin="round"
          paintOrder="stroke fill"
        >
          {active.text}
        </text>

        {/* Layer 3 (Highlight only): Crisp white middle rim (三重袋文字!) */}
        {isHi && (
          <text
            x="520"
            y={effectiveSize * 1.25}
            textAnchor="middle"
            fontFamily={FONT_SANS}
            fontWeight="900"
            fontSize={effectiveSize}
            letterSpacing="-0.02em"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth={11}
            strokeLinejoin="round"
            paintOrder="stroke fill"
          >
            {active.text}
          </text>
        )}

        {/* Layer 4: Vivid gradient foreground fill */}
        <text
          x="520"
          y={effectiveSize * 1.25}
          textAnchor="middle"
          fontFamily={FONT_SANS}
          fontWeight="900"
          fontSize={effectiveSize}
          letterSpacing="-0.02em"
          fill={`url(#${gradId})`}
        >
          {active.text}
        </text>
      </svg>
    </div>
  );
};

/**
 * Clean Camera Rig (zero zoom-blur "bowan-bowan" distortion at scene cuts).
 */
export const WhipZoomCamera: React.FC<{
  durationInFrames: number;
  baseScale?: number;
  baseY?: number;
  enterWhip?: boolean;
  exitWhip?: boolean;
  children: React.ReactNode;
}> = ({
  baseScale = 1,
  baseY = 0,
  children,
}) => {
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${baseScale}) translate3d(0, ${baseY}px, 0)`,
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
