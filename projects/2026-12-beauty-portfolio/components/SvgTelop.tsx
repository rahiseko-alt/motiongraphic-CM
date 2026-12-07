import React, { useId } from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export type TelopVariant = 'gold' | 'rose' | 'sky' | 'botanical' | 'editorial';
export type TelopEntrance = 'slam' | 'mask' | 'hardcut' | 'gentle';

interface SvgTelopProps {
  lines: string[];
  variant?: TelopVariant;
  entrance?: TelopEntrance;
  fontSize?: number;
  y?: number;
  delay?: number;
  durationInFrames?: number;
  skewDeg?: number;
  lineStagger?: number;
}

const PALETTES: Record<
  TelopVariant,
  { top: string; mid: string; bot: string; innerStroke: string; outerStroke: string; shadow: string }
> = {
  gold: {
    top: '#FFF9E2',
    mid: '#F5C65D',
    bot: '#C97E24',
    innerStroke: '#FFFFFF',
    outerStroke: '#28170C',
    shadow: 'rgba(22, 12, 6, 0.72)',
  },
  rose: {
    top: '#FFF4F0',
    mid: '#F39C84',
    bot: '#C95138',
    innerStroke: '#FFFFFF',
    outerStroke: '#2A130E',
    shadow: 'rgba(30, 10, 8, 0.72)',
  },
  sky: {
    top: '#FFFFFF',
    mid: '#BCE8FF',
    bot: '#389AE6',
    innerStroke: '#FFFFFF',
    outerStroke: '#0E253D',
    shadow: 'rgba(10, 24, 42, 0.72)',
  },
  botanical: {
    top: '#FFFDF7',
    mid: '#D7EED8',
    bot: '#589F6C',
    innerStroke: '#FFFFFF',
    outerStroke: '#152B1B',
    shadow: 'rgba(12, 26, 16, 0.72)',
  },
  editorial: {
    top: '#FFFDF9',
    mid: '#FBF4EB',
    bot: '#EBD9C3',
    innerStroke: 'none',
    outerStroke: 'none',
    shadow: 'rgba(16, 10, 8, 0.58)',
  },
};

/**
 * Studio-grade 4:2:0-safe SVG <text> + <linearGradient> Kinetic Telop (Round 3).
 * - React.useId() guarantees zero SVG gradient ID collisions across overlapping scenes
 * - Per-line stagger choreography (float-precision 60fps mask reveals, zero integer stepping)
 * - Editorial Mincho has zero dark stroke so serif hairlines stay Vogue-magazine sharp
 */
export const SvgTelop: React.FC<SvgTelopProps> = ({
  lines,
  variant = 'gold',
  entrance = 'slam',
  fontSize = 68,
  y = 1435,
  delay = 0,
  durationInFrames,
  skewDeg = 0,
  lineStagger = 4,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uid = useId().replace(/:/g, '');
  const p = PALETTES[variant];
  const baseFrame = frame - delay;
  if (baseFrame < 0) return null;

  const gradId = `tg-${uid}`;
  const isEditorial = variant === 'editorial';
  const outerW = isEditorial ? 0 : Math.round(fontSize * 0.16);
  const innerW = isEditorial ? 0 : Math.round(fontSize * 0.072);
  const shadowW = isEditorial ? 0 : Math.round(fontSize * 0.18);

  const exitOpacity =
    durationInFrames && baseFrame > durationInFrames - 8
      ? interpolate(baseFrame, [durationInFrames - 8, durationInFrames], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  const lineHeight = fontSize * 1.28;
  const totalHeight = lines.length * lineHeight + 76;
  const fontFamily = isEditorial
    ? '"Shippori Mincho", "Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", serif'
    : '"Noto Sans JP", "Meiryo", "Hiragino Kaku Gothic ProN", sans-serif';
  const fontWeight = isEditorial ? 700 : 900;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: y - totalHeight / 2,
        width: 1080,
        height: totalHeight,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        opacity: exitOpacity,
      }}
    >
      {lines.map((line, i) => {
        const lf = baseFrame - (entrance === 'hardcut' ? 0 : i * lineStagger);
        if (lf < 0) return <div key={i} style={{ height: lineHeight }} />;

        let opacity = 1;
        let transform = `skewX(${skewDeg}deg)`;
        let clipPath = 'none';

        if (entrance === 'slam') {
          const sp = spring({ frame: lf, fps, config: { damping: 12, stiffness: 280, mass: 0.65 } });
          const sc = interpolate(sp, [0, 1], [1.22, 1.0]);
          opacity = Math.min(1, lf / 3.5);
          transform = `scale(${sc}) skewX(${skewDeg}deg)`;
        } else if (entrance === 'mask') {
          const prog = interpolate(lf, [0, 18], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          });
          // Float precision percentage -> silky 60fps with zero stepping
          clipPath = `inset(0% ${((1 - prog) * 100).toFixed(2)}% 0% 0%)`;
          opacity = Math.min(1, prog * 1.5);
          transform = `translate3d(${((1 - prog) * -16).toFixed(2)}px, 0, 0) skewX(${skewDeg}deg)`;
        } else if (entrance === 'hardcut') {
          opacity = 1;
          transform = `skewX(${skewDeg}deg)`;
        } else {
          const prog = interpolate(lf, [0, 14], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          opacity = prog;
          transform = `translate3d(0, ${((1 - prog) * 14).toFixed(2)}px, 0) skewX(${skewDeg}deg)`;
        }

        const svgH = lineHeight + 24;
        const cy = fontSize * 0.96;

        return (
          <div
            key={i}
            style={{
              width: 1080,
              height: lineHeight,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              opacity,
              transform,
              clipPath,
              transformOrigin: 'center center',
            }}
          >
            <svg width={1080} height={svgH} viewBox={`0 0 1080 ${svgH}`} style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id={`${gradId}-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={p.top} />
                  <stop offset="50%" stopColor={p.mid} />
                  <stop offset="100%" stopColor={p.bot} />
                </linearGradient>
              </defs>
              <text
                x={540}
                y={cy + 6}
                textAnchor="middle"
                fontFamily={fontFamily}
                fontWeight={fontWeight}
                fontSize={fontSize}
                letterSpacing={isEditorial ? '0.12em' : '0.06em'}
                fill={p.shadow}
                stroke={shadowW > 0 ? p.shadow : 'none'}
                strokeWidth={shadowW}
                strokeLinejoin="round"
                paintOrder="stroke"
              >
                {line}
              </text>
              {outerW > 0 && (
                <text
                  x={540}
                  y={cy}
                  textAnchor="middle"
                  fontFamily={fontFamily}
                  fontWeight={fontWeight}
                  fontSize={fontSize}
                  letterSpacing="0.06em"
                  fill="none"
                  stroke={p.outerStroke}
                  strokeWidth={outerW}
                  strokeLinejoin="round"
                >
                  {line}
                </text>
              )}
              {innerW > 0 && (
                <text
                  x={540}
                  y={cy}
                  textAnchor="middle"
                  fontFamily={fontFamily}
                  fontWeight={fontWeight}
                  fontSize={fontSize}
                  letterSpacing="0.06em"
                  fill="none"
                  stroke={p.innerStroke}
                  strokeWidth={innerW}
                  strokeLinejoin="round"
                >
                  {line}
                </text>
              )}
              <text
                x={540}
                y={cy}
                textAnchor="middle"
                fontFamily={fontFamily}
                fontWeight={fontWeight}
                fontSize={fontSize}
                letterSpacing={isEditorial ? '0.12em' : '0.06em'}
                fill={`url(#${gradId}-${i})`}
              >
                {line}
              </text>
            </svg>
          </div>
        );
      })}
    </div>
  );
};
