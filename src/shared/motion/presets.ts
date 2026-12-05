import type { SpringConfig } from 'remotion';

/**
 * Apple / Google-inspired spring physics presets.
 * Always prefer spring() over linear interpolation for UI & kinetic typography.
 */
export const SPRING_PRESETS = {
  /** Crisp, zero-overshoot Apple-style UI reveal */
  snappy: {
    damping: 22,
    mass: 0.8,
    stiffness: 220,
    overshootClamping: true,
  },
  /** Smooth, weighty editorial glide */
  smooth: {
    damping: 200,
    mass: 1,
    stiffness: 120,
  },
  /** Energetic Google-style kinetic pop */
  pop: {
    damping: 12,
    mass: 0.7,
    stiffness: 260,
  },
  /** Heavy hero element entrance */
  hero: {
    damping: 26,
    mass: 1.4,
    stiffness: 140,
  },
} as const satisfies Record<string, Partial<SpringConfig>>;
