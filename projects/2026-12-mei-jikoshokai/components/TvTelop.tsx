import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';

interface TvBangTelopProps {
  text: string;
  startFrame?: number;
  fillColor?: string;
  strokeColor?: string;
  shadowColor?: string;
  fontSize?: number;
}

/**
 * TV/YouTube Shorts "バーン！" impact pop-in telop with thick outline & hard drop shadow.
 */
export const TvBangTelop: React.FC<TvBangTelopProps> = ({
  text,
  startFrame = 0,
  fillColor = '#FFF8F0',
  strokeColor = '#D94E34',
  shadowColor = '#1C1412',
  fontSize = 76,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const pop = spring({
    frame: local,
    fps,
    config: { damping: 10, stiffness: 320, mass: 0.7 },
  });

  // Impact overshoot: starts big (1.45) -> snaps to 1.0
  const scale = interpolate(pop, [0, 0.5, 1], [1.45, 0.94, 1]);
  const opacity = interpolate(local, [0, 4], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      className="relative inline-block font-black tracking-tight leading-none text-center select-none"
      style={{
        fontSize,
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      {/* Hard shadow layer */}
      <span
        aria-hidden
        className="absolute inset-0"
        style={{
          color: shadowColor,
          WebkitTextStroke: `16px ${shadowColor}`,
          transform: 'translate(6px, 8px)',
        }}
      >
        {text}
      </span>
      {/* Thick colored border layer */}
      <span
        aria-hidden
        className="absolute inset-0"
        style={{
          color: strokeColor,
          WebkitTextStroke: `14px ${strokeColor}`,
        }}
      >
        {text}
      </span>
      {/* Crisp fill layer */}
      <span className="relative z-10" style={{ color: fillColor }}>
        {text}
      </span>
    </div>
  );
};

interface TvKiranTelopProps {
  text: string;
  startFrame?: number;
  fontSize?: number;
}

/**
 * TV-style "キラーン✨" telop with diagonal light-sweep and 4-point star sparkles.
 */
export const TvKiranTelop: React.FC<TvKiranTelopProps> = ({
  text,
  startFrame = 0,
  fontSize = 68,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const enter = spring({
    frame: local,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Diagonal shine sweep from -30% to 130% between frames 10..42
  const sweep = interpolate(local, [10, 42], [-30, 130], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Sparkle twinkle
  const sparkle1 = spring({
    frame: Math.max(0, local - 14),
    fps,
    config: { damping: 12, stiffness: 200 },
  });
  const sparkle2 = spring({
    frame: Math.max(0, local - 24),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const sparkle1Scale = interpolate(sparkle1, [0, 0.5, 1], [0, 1.35, 0.9]);
  const sparkle2Scale = interpolate(sparkle2, [0, 0.5, 1], [0, 1.25, 0.85]);

  return (
    <div
      className="relative inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-gradient-to-r from-[#E86A58] via-[#F29F67] to-[#E86A58] shadow-2xl border-2 border-[#FFF8F0]/80 overflow-hidden select-none"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [28, 0])}px) scale(${interpolate(
          enter,
          [0, 1],
          [0.9, 1]
        )})`,
      }}
    >
      {/* Text */}
      <span
        className="relative z-10 font-black tracking-tight text-[#FFF8F0]"
        style={{
          fontSize,
          textShadow: '0 4px 12px rgba(28, 20, 18, 0.45)',
        }}
      >
        {text}
      </span>

      {/* Diagonal Киラーン light sweep */}
      <div
        className="absolute inset-y-0 w-28 pointer-events-none"
        style={{
          left: `${sweep}%`,
          transform: 'skewX(-24deg)',
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, transparent 100%)',
        }}
      />

      {/* 4-point Star Sparkles */}
      <svg
        viewBox="0 0 24 24"
        className="absolute -top-1 left-4 w-10 h-10 text-[#FFFDF7] z-20"
        style={{ transform: `scale(${sparkle1Scale}) rotate(${local * 2}deg)` }}
      >
        <path
          fill="currentColor"
          d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="absolute -bottom-1 right-5 w-8 h-8 text-[#FFFDF7] z-20"
        style={{ transform: `scale(${sparkle2Scale}) rotate(${-local * 2}deg)` }}
      >
        <path
          fill="currentColor"
          d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
        />
      </svg>
    </div>
  );
};
