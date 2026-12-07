import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';

export type WipeDirection = 'ltr' | 'rtl' | 'vertical';

interface ClipDiagonalRevealProps {
  durationInFrames?: number;
  edgeColor?: string;
  direction?: WipeDirection;
  children: React.ReactNode;
}

/**
 * Mathematically exact overlapping clip-path wipe (ltr / rtl / vertical).
 * Diagonal slope: dx = 24% of 1080px = 259.2px over 1920px => atan2(259.2, 1920) = 7.69 deg.
 * Edge light ribbon matches the exact 7.69 deg seam angle with zero drift!
 */
export const ClipDiagonalReveal: React.FC<ClipDiagonalRevealProps> = ({
  durationInFrames = 16,
  edgeColor = '#F3C77C',
  direction = 'ltr',
  children,
}) => {
  const frame = useCurrentFrame();
  const prog = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  let clipPath = 'none';
  let edgeStyle: React.CSSProperties | null = null;

  if (prog < 1) {
    if (direction === 'ltr') {
      const topX = Math.min(100, Math.max(0, interpolate(prog, [0, 1], [0, 124])));
      const botX = Math.min(100, Math.max(0, interpolate(prog, [0, 1], [-24, 100])));
      clipPath = `polygon(0% 0%, ${topX.toFixed(2)}% 0%, ${botX.toFixed(2)}% 100%, 0% 100%)`;
      const edgeX = interpolate(prog, [0, 1], [-130, 1210]);
      edgeStyle = {
        top: -220,
        left: 0,
        width: 24,
        height: 2360,
        transform: `translate3d(${edgeX.toFixed(1)}px, 0, 0) rotate(7.69deg)`,
        background: `linear-gradient(90deg, rgba(255,255,255,0) 0%, ${edgeColor} 50%, rgba(255,255,255,0.95) 100%)`,
      };
    } else if (direction === 'rtl') {
      const topX = Math.min(100, Math.max(0, interpolate(prog, [0, 1], [100, -24])));
      const botX = Math.min(100, Math.max(0, interpolate(prog, [0, 1], [124, 0])));
      clipPath = `polygon(${topX.toFixed(2)}% 0%, 100% 0%, 100% 100%, ${botX.toFixed(2)}% 100%)`;
      const edgeX = interpolate(prog, [0, 1], [1210, -130]);
      edgeStyle = {
        top: -220,
        left: 0,
        width: 24,
        height: 2360,
        transform: `translate3d(${edgeX.toFixed(1)}px, 0, 0) rotate(-7.69deg)`,
        background: `linear-gradient(270deg, rgba(255,255,255,0) 0%, ${edgeColor} 50%, rgba(255,255,255,0.95) 100%)`,
      };
    } else {
      const y = interpolate(prog, [0, 1], [100, 0]);
      clipPath = `inset(${y.toFixed(2)}% 0% 0% 0%)`;
      const edgeY = interpolate(prog, [0, 1], [1920, -24]);
      edgeStyle = {
        top: 0,
        left: 0,
        width: 1080,
        height: 22,
        transform: `translate3d(0, ${edgeY.toFixed(1)}px, 0)`,
        background: `linear-gradient(180deg, rgba(255,255,255,0) 0%, ${edgeColor} 50%, rgba(255,255,255,0.95) 100%)`,
      };
    }
  }

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath }}>{children}</AbsoluteFill>
      {edgeStyle && frame >= 0 && frame < durationInFrames && (
        <div
          style={{
            position: 'absolute',
            filter: 'blur(3px)',
            pointerEvents: 'none',
            zIndex: 55,
            ...edgeStyle,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

interface IrisRevealProps {
  durationInFrames?: number;
  children: React.ReactNode;
}

export const IrisReveal: React.FC<IrisRevealProps> = ({ durationInFrames = 18, children }) => {
  const frame = useCurrentFrame();
  const radius = interpolate(frame, [0, durationInFrames], [0, 140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill style={{ clipPath: frame >= durationInFrames ? 'none' : `circle(${radius.toFixed(2)}% at 50% 48%)` }}>
      {children}
    </AbsoluteFill>
  );
};

interface SoftLightDissolveProps {
  durationInFrames?: number;
  children: React.ReactNode;
}

/**
 * Luxury soft-aperture opacity + highlight bloom bridge (for Act 8 -> Act 9 CTA).
 */
export const SoftLightDissolve: React.FC<SoftLightDissolveProps> = ({ durationInFrames = 18, children }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.33, 1, 0.68, 1),
  });
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

interface OpticalSweepProps {
  durationInFrames?: number;
  tint?: string;
  angleDeg?: number;
  reverse?: boolean;
}

/**
 * Multi-layer warm champagne anamorphic flare sweep (wide bloom + crisp white core).
 */
export const OpticalSweep: React.FC<OpticalSweepProps> = ({
  durationInFrames = 16,
  tint = '#F6D89B',
  angleDeg = 14,
  reverse = false,
}) => {
  const frame = useCurrentFrame();
  if (frame < 0 || frame > durationInFrames) return null;

  const prog = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const x = reverse ? interpolate(prog, [0, 1], [1100, -900]) : interpolate(prog, [0, 1], [-900, 1100]);
  const opacity = interpolate(prog, [0, 0.3, 1], [0, 0.72, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 50,
        opacity,
        mixBlendMode: 'screen',
      }}
    >
      {/* Wide warm champagne halation */}
      <div
        style={{
          position: 'absolute',
          top: -300,
          left: 0,
          width: 960,
          height: 2500,
          transform: `translate3d(${x.toFixed(1)}px, 0, 0) rotate(${angleDeg}deg)`,
          background: `linear-gradient(90deg, rgba(255,255,255,0) 0%, ${tint} 42%, rgba(255,255,255,0.92) 52%, ${tint} 62%, rgba(255,255,255,0) 100%)`,
        }}
      />
      {/* Crisp optical core */}
      <div
        style={{
          position: 'absolute',
          top: -300,
          left: 0,
          width: 140,
          height: 2500,
          transform: `translate3d(${(x + 410).toFixed(1)}px, 0, 0) rotate(${angleDeg}deg)`,
          background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, #FFFFFF 50%, rgba(255,255,255,0) 100%)',
          filter: 'blur(8px)',
        }}
      />
    </div>
  );
};
