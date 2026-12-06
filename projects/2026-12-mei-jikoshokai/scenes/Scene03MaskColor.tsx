import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { evolvePath } from '@remotion/paths';
import { Palette, Sparkles } from 'lucide-react';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import flowBeautySerum from '../assets/flow_beauty_serum.mp4';

const CALLOUT_ANCHOR = { x: 630, y: 820 };
const CALLOUT_LINE = 'M 630 820 L 735 445 L 1024 445';

const BOKEH_DOTS = [
  { x: 160, y: 420, size: 34, speed: 0.9, delay: 0 },
  { x: 860, y: 520, size: 46, speed: 1.2, delay: 15 },
  { x: 240, y: 1240, size: 28, speed: 0.8, delay: 25 },
  { x: 820, y: 1120, size: 52, speed: 1.1, delay: 10 },
  { x: 540, y: 340, size: 24, speed: 1.4, delay: 30 },
];

export const Scene03MaskColor: React.FC = () => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({
    frame: localFrame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const isColorPhase = localFrame >= 180;

  // Callout line & product card enter (0..180)
  const lineProgress = interpolate(localFrame, [25, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const evolvedLine = evolvePath(lineProgress, CALLOUT_LINE);

  const badgeEnter = spring({
    frame: Math.max(0, localFrame - 40),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Warm light-leak pulse
  const lightLeakOpacity = interpolate(
    Math.sin(localFrame * 0.08),
    [-1, 1],
    [0.18, 0.42]
  );

  // Color grading wipe (180..360)
  const wipePct = interpolate(localFrame, [185, 295], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill className="bg-[#1C1412] text-[#FAF3EB] overflow-hidden">
      {/* Base Beauty Product Video */}
      <AbsoluteFill>
        <OffthreadVideo
          src={flowBeautySerum}
          muted
          className="w-full h-full object-cover"
          style={{
            filter: isColorPhase
              ? 'saturate(0.3) contrast(0.92) brightness(0.9)'
              : 'saturate(1.08)',
          }}
        />
      </AbsoluteFill>

      {/* Warm Color-Graded Overlay Wipe during Color Phase */}
      {isColorPhase && (
        <AbsoluteFill
          style={{
            clipPath: `inset(0 ${100 - wipePct}% 0 0)`,
          }}
        >
          <OffthreadVideo
            src={flowBeautySerum}
            muted
            className="w-full h-full object-cover"
            style={{
              filter: 'saturate(1.28) sepia(0.16) contrast(1.06)',
            }}
          />
        </AbsoluteFill>
      )}

      {/* Wipe Divider during Color Phase (clamped & faded at edges so it never clips) */}
      {isColorPhase && (
        <>
          <div
            className="absolute top-0 bottom-0 w-1.5 bg-[#FAF3EB] shadow-2xl z-20"
            style={{
              left: `${wipePct}%`,
              opacity: interpolate(wipePct, [0, 5, 95, 100], [0, 1, 1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full bg-[#1C1412] text-[#FAF3EB] text-xl font-extrabold whitespace-nowrap border border-[#F4C2A1]/40 shadow-xl z-20"
            style={{
              left: `${Math.max(14, Math.min(86, wipePct))}%`,
              opacity: interpolate(wipePct, [0, 8, 92, 100], [0, 1, 1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            暖色仕上げ
          </div>
        </>
      )}

      {/* Warm Light Leak & Floating Bokeh Effects during Product Effect Phase */}
      {!isColorPhase && (
        <>
          <div
            className="absolute -top-24 -right-24 w-[680px] h-[680px] rounded-full blur-[90px] pointer-events-none"
            style={{
              opacity: lightLeakOpacity,
              background:
                'radial-gradient(circle, rgba(242,159,103,0.9) 0%, rgba(232,106,88,0.35) 45%, transparent 70%)',
            }}
          />

          {BOKEH_DOTS.map((dot, idx) => {
            const floatY = Math.sin((localFrame + dot.delay) * 0.06 * dot.speed) * 28;
            const twinkle = interpolate(
              Math.sin((localFrame + dot.delay) * 0.1),
              [-1, 1],
              [0.25, 0.75]
            );
            return (
              <div
                key={idx}
                className="absolute rounded-full bg-[#FFF3E0] blur-[2px] pointer-events-none"
                style={{
                  left: dot.x,
                  top: dot.y + floatY,
                  width: dot.size,
                  height: dot.size,
                  opacity: twinkle,
                }}
              />
            );
          })}

          {/* Animated SVG Leader Line + Product Callout Pill */}
          <svg
            viewBox="0 0 1080 1920"
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
          >
            <circle
              cx={CALLOUT_ANCHOR.x}
              cy={CALLOUT_ANCHOR.y}
              r={18}
              fill="rgba(255, 248, 240, 0.25)"
              opacity={interpolate(lineProgress, [0, 0.2], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })}
            />
            <circle
              cx={CALLOUT_ANCHOR.x}
              cy={CALLOUT_ANCHOR.y}
              r={8}
              fill="#FFF8F0"
              opacity={interpolate(lineProgress, [0, 0.2], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })}
            />
            <path
              d={CALLOUT_LINE}
              fill="none"
              stroke="#FFF8F0"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={evolvedLine.strokeDasharray}
              strokeDashoffset={evolvedLine.strokeDashoffset}
            />
          </svg>

          <div
            className="absolute right-[56px] top-[318px] z-20 px-6 py-4 rounded-2xl bg-[#1C1412]/75 border border-[#F4C2A1]/50 backdrop-blur-md shadow-2xl"
            style={{
              opacity: badgeEnter,
              transform: `translateY(${interpolate(badgeEnter, [0, 1], [16, 0])}px)`,
            }}
          >
            <div className="text-lg font-bold text-[#F29F67] tracking-wider">
              BEAUTY SERUM
            </div>
            <div className="text-3xl font-extrabold text-[#FFF8F0]">
              とろみ保湿エッセンス
            </div>
          </div>
        </>
      )}

      {/* Top & Bottom Readability Gradients */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(28,20,18,0.65) 0%, transparent 25%, transparent 72%, rgba(28,20,18,0.82) 100%)',
        }}
      />

      {/* Top Skill Pill */}
      <div
        className="relative z-30 px-10 pt-16"
        style={{
          opacity: headerEnter,
          transform: `translateY(${interpolate(headerEnter, [0, 1], [20, 0])}px)`,
        }}
      >
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#E86A58] text-[#FAF3EB] text-2xl font-bold tracking-wider shadow-lg">
          {isColorPhase ? <Palette className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
          {isColorPhase
            ? '技 04 ／ 色の設計（暖色カラー調整）'
            : '技 03 ／ 美容商品紹介エフェクト'}
        </div>
      </div>

      {/* Bottom Short-Video Caption */}
      <div className="absolute inset-x-0 bottom-24 z-30 px-10 text-center">
        <div className="inline-block px-7 py-4 rounded-2xl bg-[#1C1412]/80 border border-[#FAF3EB]/20 backdrop-blur-md text-3xl font-extrabold text-[#FAF3EB] shadow-xl">
          {isColorPhase
            ? '商品の魅力が伝わる暖色トーンへ調整'
            : '光のボケ・引き出し線で商品を惹き立てる'}
        </div>
      </div>
    </AbsoluteFill>
  );
};
