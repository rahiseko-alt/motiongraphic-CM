import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONT_SANS } from '../assets/assets';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/**
 * Scene 12 — Studio Typography End-Card (248f = 4.13s).
 * No desk/keyboard footage: clean obsidian canvas with warm gold ambient drift,
 * gold optical light-leak bookend (echoing Scene 01), and clear job-application positioning:
 * 「映像編集 / AI生成動画を組み合わせた編集が得意です」.
 */
export const Scene06CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Gold light-leak sweep (bookend matching Scene 01)
  const sweep = interpolate(frame, [0, 32], [-25, 125], { ...clamp, easing: (t) => t * t * (3 - 2 * t) });
  const sweepOpacity = interpolate(frame, [0, 6, 26, 38], [0, 1, 1, 0], clamp);

  const l1 = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 22, stiffness: 150, mass: 0.85 } });
  const l2 = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 20, stiffness: 165, mass: 0.85 } });
  const l3 = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 24, stiffness: 140, mass: 0.9 } });

  const glowX = interpolate(frame, [0, durationInFrames], [20, 80]);
  const glowY = 44 + Math.sin(frame * 0.08) * 6;
  const outro = interpolate(frame, [durationInFrames - 16, durationInFrames], [1, 0], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black, overflow: 'hidden' }}>
      <AbsoluteFill style={{ opacity: outro }}>
        {/* Deep studio ambient gradient with continuous warm gold light drift */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse 760px 620px at ${glowX}% ${glowY}%, rgba(230,167,74,0.20) 0%, rgba(230,167,74,0.06) 45%, rgba(11,11,13,0) 78%), linear-gradient(180deg, #0E0E12 0%, #09090B 100%)`,
          }}
        />

        <div
          style={{
            position: 'absolute',
            left: 72,
            right: 72,
            top: 460,
            textAlign: 'center',
            fontFamily: FONT_SANS,
            color: '#FFFFFF',
          }}
        >
          {/* Main application positioning statement */}
          <div
            style={{
              fontSize: 48,
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: COLORS.amber,
              opacity: interpolate(frame, [10, 22], [0, 1], clamp),
              transform: `translateY(${interpolate(l1, [0, 1], [24, 0])}px)`,
            }}
          >
            映像編集 / AI生成動画
          </div>

          <div
            style={{
              marginTop: 26,
              fontSize: 78,
              fontWeight: 900,
              lineHeight: 1.32,
              letterSpacing: '0.02em',
              opacity: interpolate(frame, [24, 38], [0, 1], clamp),
              transform: `translateY(${interpolate(l2, [0, 1], [32, 0])}px)`,
              textShadow: '0 8px 34px rgba(0,0,0,0.85)',
            }}
          >
            組み合わせた編集が
            <br />
            <span style={{ color: COLORS.amber }}>得意</span>です
          </div>

          <div
            style={{
              marginTop: 76,
              opacity: interpolate(frame, [42, 58], [0, 1], clamp),
              transform: `translateY(${interpolate(l3, [0, 1], [20, 0])}px)`,
            }}
          >
            <div style={{ fontSize: 42, fontWeight: 700, letterSpacing: '0.06em', color: '#E6E2D8' }}>
              この45秒、すべてひとりで制作
            </div>
            <div style={{ marginTop: 24, fontSize: 52, fontWeight: 900, letterSpacing: '0.04em', color: COLORS.amber }}>
              ご連絡お待ちしております
            </div>
          </div>
        </div>

        {/* Gold optical light-leak bookend */}
        <AbsoluteFill
          style={{
            background: `linear-gradient(90deg, transparent ${sweep - 18}%, rgba(230,167,74,0.65) ${sweep - 4}%, rgba(245,243,238,0.9) ${sweep}%, transparent ${sweep + 3}%)`,
            mixBlendMode: 'screen',
            opacity: sweepOpacity,
            pointerEvents: 'none',
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
