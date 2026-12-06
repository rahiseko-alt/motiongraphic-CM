import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { evolvePath } from '@remotion/paths';
import { Pencil, Sparkles } from 'lucide-react';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import irasutoyaWorried from '../assets/irasutoya_worried.jpg';
import irasutoyaHappy from '../assets/irasutoya_happy.jpg';

const SWEEP_PATH = 'M 40 160 C 220 20, 420 210, 620 70 C 780 -20, 920 110, 1020 35';

const SPARKLE_SPOTS = [
  { x: 110, y: 310, size: 38, delay: 0 },
  { x: 910, y: 340, size: 44, delay: 10 },
  { x: 140, y: 690, size: 30, delay: 18 },
  { x: 890, y: 660, size: 34, delay: 6 },
];

/**
 * 技 06: いらすとや風「動くイラスト解説」＋蛍光ペンマーカー＋円形アイリスワイプ＋動くグラフ＆数字カウントアップ
 */
export const SceneIllustMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: SPRING_PRESETS.snappy });

  // Classic 2-step stop-motion wobble (6 steps/sec @ 60fps) for authentic animated illustration feel
  const step = Math.floor(frame / 10) % 2;

  // Phase 1 (0..180): Worried creator + highlighter marker sweep
  const worriedEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: SPRING_PRESETS.pop,
  });
  const bubbleEnter = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: SPRING_PRESETS.pop,
  });
  const markerSweep = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 20, stiffness: 160, overshootClamping: true },
  });

  // Circular iris wipe transition into Phase 2 (frames 168..204)
  const irisProgress = spring({
    frame: Math.max(0, frame - 168),
    fps,
    config: { damping: 24, stiffness: 120, overshootClamping: true },
  });
  const irisRadius = interpolate(irisProgress, [0, 1], [0, 125]);
  const showPhase2 = frame >= 168;

  // Phase 2 local frame
  const p2Frame = Math.max(0, frame - 178);
  const happyEnter = spring({
    frame: p2Frame,
    fps,
    config: SPRING_PRESETS.pop,
  });
  const cardEnter = spring({
    frame: Math.max(0, p2Frame - 10),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const curveProgress = interpolate(p2Frame, [10, 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const evolvedCurve = evolvePath(curveProgress, SWEEP_PATH);

  return (
    <AbsoluteFill className="bg-[#FBF4E5] text-[#1C1412] overflow-hidden select-none">
      {/* ==================== PHASE 1: WORRIED ILLUSTRATION + HIGHLIGHTER ==================== */}
      <AbsoluteFill className="bg-[#FBF4E5] px-10 pt-16 pb-16 flex flex-col justify-between">
        {/* Top Skill Badge */}
        <div
          style={{
            opacity: headerEnter,
            transform: `translateY(${interpolate(headerEnter, [0, 1], [20, 0])}px)`,
          }}
        >
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#1C1412] text-[#FAF3EB] text-2xl font-bold tracking-wider shadow-lg">
            <Pencil className="w-6 h-6 text-[#F29F67]" />
            技 06 ／ 動くイラスト＆解説演出
          </div>

          <h2 className="mt-7 text-[54px] font-extrabold tracking-tight leading-[1.28] text-[#1C1412]">
            動画編集に
            <br />
            <span className="relative inline-block px-2">
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-1 h-[46%] rounded-md bg-[#FFD166] -z-0 origin-left"
                style={{ transform: `scaleX(${markerSweep})` }}
              />
              <span className="relative z-10">時間がかかりすぎる…</span>
            </span>
          </h2>
        </div>

        {/* Animated Speech Bubble + Irasutoya-style Illustration */}
        <div className="relative flex flex-col items-center my-auto">
          {/* Pop-in speech bubble */}
          <div
            className="mb-3 px-7 py-4 rounded-3xl bg-white border-[4px] border-[#1C1412] shadow-lg text-3xl font-extrabold text-[#1C1412] relative z-10"
            style={{
              opacity: bubbleEnter,
              transform: `scale(${interpolate(bubbleEnter, [0, 1], [0.7, 1])}) translateY(${
                step === 0 ? 0 : -6
              }px)`,
            }}
          >
            カットもテロップも大変…
            <div className="absolute left-1/2 -bottom-3.5 -translate-x-1/2 w-6 h-6 bg-white border-r-[4px] border-b-[4px] border-[#1C1412] rotate-45" />
          </div>

          {/* 2-step animated character illustration */}
          <div
            className="w-[700px] h-[700px] flex items-center justify-center"
            style={{
              opacity: worriedEnter,
              transform: `scale(${interpolate(worriedEnter, [0, 1], [0.82, 1])}) rotate(${
                step === 0 ? -2.2 : 2.2
              }deg) translateY(${step === 0 ? 0 : -12}px)`,
            }}
          >
            <Img
              src={irasutoyaWorried}
              className="w-full h-full object-contain mix-blend-multiply"
              style={{
                WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 62%, transparent 94%)',
                maskImage: 'radial-gradient(circle at 50% 50%, black 62%, transparent 94%)',
              }}
            />
          </div>
        </div>

        {/* Bottom Caption */}
        <div className="text-center">
          <div className="inline-block px-7 py-4 rounded-2xl bg-[#1C1412] text-[#FAF3EB] text-3xl font-extrabold shadow-xl">
            蛍光ペン強調＋動くイラストで分かりやすく
          </div>
        </div>
      </AbsoluteFill>

      {/* ==================== PHASE 2: CIRCULAR IRIS WIPE -> HAPPY + ANIMATED CHART ==================== */}
      {showPhase2 && (
        <AbsoluteFill
          className="bg-[#FBF4E5] px-10 pt-16 pb-16 flex flex-col justify-between z-20"
          style={{
            clipPath: `circle(${irisRadius}% at 50% 50%)`,
          }}
        >
          {/* Warm soft radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 28%, rgba(242,159,103,0.22), transparent 60%)',
            }}
          />

          {/* Floating comic sparkles */}
          {SPARKLE_SPOTS.map((sp, i) => {
            const twinkle = interpolate(
              Math.sin((p2Frame + sp.delay) * 0.18),
              [-1, 1],
              [0.4, 1]
            );
            return (
              <svg
                key={i}
                viewBox="0 0 24 24"
                className="absolute text-[#E86A58] pointer-events-none"
                style={{
                  left: sp.x,
                  top: sp.y,
                  width: sp.size,
                  height: sp.size,
                  opacity: twinkle * happyEnter,
                  transform: `scale(${0.8 + twinkle * 0.35}) rotate(${(p2Frame + i * 20) * 1.5}deg)`,
                }}
              >
                <path
                  fill="currentColor"
                  d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
                />
              </svg>
            );
          })}

          {/* Top Skill Badge */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#E86A58] text-[#FAF3EB] text-2xl font-bold tracking-wider shadow-lg">
              <Sparkles className="w-6 h-6" />
              01 · STORYTELLING & ANIMATION
            </div>
            <h2 className="mt-5 text-[52px] font-extrabold tracking-tight leading-tight text-[#1C1412]">
              丸投げOK！<span className="text-[#E86A58]">伝わる動画</span>へ
            </h2>
          </div>

          {/* Joyful bouncing Irasutoya illustration */}
          <div className="relative z-10 flex justify-center -my-4">
            <div
              className="w-[500px] h-[500px] flex items-center justify-center"
              style={{
                opacity: happyEnter,
                transform: `scale(${interpolate(happyEnter, [0, 1], [0.75, 1])}) rotate(${
                  step === 0 ? -2.8 : 2.8
                }deg) translateY(${step === 0 ? 0 : -16}px)`,
              }}
            >
              <Img
                src={irasutoyaHappy}
                className="w-full h-full object-contain mix-blend-multiply"
                style={{
                  WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 62%, transparent 94%)',
                  maskImage: 'radial-gradient(circle at 50% 50%, black 62%, transparent 94%)',
                }}
              />
            </div>
          </div>

          {/* Cardless Kinetic Motion Graphic: Sweeping SVG curve + Floating Typographic Pillars */}
          <div
            className="relative z-10 flex flex-col gap-6"
            style={{
              opacity: cardEnter,
              transform: `translateY(${interpolate(cardEnter, [0, 1], [28, 0])}px)`,
            }}
          >
            <svg viewBox="0 0 1060 190" className="w-full h-36 overflow-visible">
              <defs>
                <linearGradient id="illustRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E86A58" />
                  <stop offset="50%" stopColor="#F29F67" />
                  <stop offset="100%" stopColor="#1C1412" />
                </linearGradient>
              </defs>
              <path
                d={SWEEP_PATH}
                fill="none"
                stroke="rgba(28,20,18,0.1)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d={SWEEP_PATH}
                fill="none"
                stroke="url(#illustRibbon)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={evolvedCurve.strokeDasharray}
                strokeDashoffset={evolvedCurve.strokeDashoffset}
              />
            </svg>

            <div className="grid grid-cols-3 gap-6 text-center px-2">
              {[
                { num: '01', word: '構成設計', delay: 16 },
                { num: '02', word: 'テンポ演出', delay: 26 },
                { num: '03', word: '世界観', delay: 36 },
              ].map((p) => {
                const pop = spring({
                  frame: Math.max(0, p2Frame - p.delay),
                  fps,
                  config: SPRING_PRESETS.pop,
                });
                return (
                  <div
                    key={p.num}
                    className="flex flex-col items-center"
                    style={{
                      opacity: pop,
                      transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px) scale(${interpolate(pop, [0, 1], [0.85, 1])})`,
                    }}
                  >
                    <span className="text-xl font-black tracking-widest text-[#E86A58]">
                      {p.num}
                    </span>
                    <span className="mt-1 text-4xl font-black text-[#1C1412] tracking-tight">
                      {p.word}
                    </span>
                    <div
                      className="mt-2 h-1.5 rounded-full bg-[#E86A58]"
                      style={{ width: `${Math.round(90 * pop)}px` }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Caption */}
          <div className="relative z-10 text-center">
            <div className="text-3xl font-black text-[#1C1412] tracking-tight">
              円形ワイプ・キャラクター・モーショングラフィックまで対応
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
