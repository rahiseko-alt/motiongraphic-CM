import React from 'react';
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { evolvePath } from '@remotion/paths';
import { Clapperboard, Palette, Sparkles, Zap } from 'lucide-react';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import flowBeautySerum from '../assets/flow_beauty_serum.mp4';
import flowTalkingCreator from '../assets/flow_talking_creator.mp4';
import warmWorkspaceImg from '../assets/warm_workspace_layers.jpg';

const CALLOUT_ANCHOR = { x: 630, y: 820 };
const CALLOUT_LINE = 'M 630 820 L 735 445 L 1024 445';
const SPEED_LINE_ANGLES = Array.from({ length: 24 }, (_, i) => (i * 360) / 24);

const BOKEH_DOTS = [
  { x: 160, y: 420, size: 34, speed: 0.9, delay: 0 },
  { x: 860, y: 520, size: 46, speed: 1.2, delay: 15 },
  { x: 240, y: 1240, size: 28, speed: 0.8, delay: 25 },
  { x: 820, y: 1120, size: 52, speed: 1.1, delay: 10 },
];

/**
 * ACT 3 (420f = 7.0s): High-craft Editing, Color & VFX Montage
 * - 0..140f:   Beauty Serum + Bokeh + Animated Callout Line
 * - 140..280f: Diagonal Wipe + Color Grading Split Wipe + Circular PiP
 * - 280..420f: Punch-in Zoom + Comic Speed Lines + Kinetic Typography
 */
export const SceneCraftMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: SPRING_PRESETS.snappy });

  // Beat 1: Callout line & bokeh
  const lineProg = interpolate(frame, [16, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const evolvedLine = evolvePath(lineProg, CALLOUT_LINE);
  const labelEnter = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Beat 2 (140..280f): Diagonal wipe + Color grading split + PiP
  const diagProg = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: { damping: 24, stiffness: 110, overshootClamping: true },
  });
  const topX = interpolate(diagProg, [0, 1], [-5, 140]);
  const botX = topX - 35;

  const colorSplitPct = interpolate(frame, [165, 255], [10, 92], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pipEnter = spring({
    frame: Math.max(0, frame - 152),
    fps,
    config: SPRING_PRESETS.pop,
  });

  // Beat 3 (280..420f): Punch-in zoom + speed lines
  const p3Frame = Math.max(0, frame - 280);
  const punchZoom = spring({
    frame: p3Frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });
  const punchScale = frame >= 280 ? interpolate(punchZoom, [0, 1], [1.0, 1.15]) : 1;
  const shakeAmp =
    frame >= 280
      ? interpolate(p3Frame, [0, 18], [14, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;
  const shakeX = Math.sin(p3Frame * 2.1) * shakeAmp;
  const shakeY = Math.cos(p3Frame * 2.7) * shakeAmp * 0.6;
  const burstEnter = spring({
    frame: Math.max(0, p3Frame - 8),
    fps,
    config: SPRING_PRESETS.pop,
  });

  return (
    <AbsoluteFill className="bg-[#1C1412] text-[#FAF3EB] overflow-hidden select-none">
      {/* ==================== BEAT 1 (0..160f): PRODUCT + BOKEH + CALLOUT ==================== */}
      {frame < 165 && (
        <AbsoluteFill className="z-0">
          <OffthreadVideo src={flowBeautySerum} muted className="w-full h-full object-cover" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 72% 35%, rgba(244,194,161,0.34), transparent 58%), linear-gradient(180deg, rgba(28,20,18,0.65) 0%, transparent 28%, transparent 65%, rgba(28,20,18,0.82) 100%)',
            }}
          />

          {/* Floating Bokeh */}
          {BOKEH_DOTS.map((b, i) => {
            const yDrift = Math.sin(frame * 0.04 * b.speed + b.delay) * 18;
            return (
              <div
                key={i}
                className="absolute rounded-full pointer-events-none"
                style={{
                  left: b.x,
                  top: b.y + yDrift,
                  width: b.size,
                  height: b.size,
                  background: 'radial-gradient(circle, rgba(255,248,240,0.85), rgba(242,159,103,0.1))',
                  filter: 'blur(2px)',
                }}
              />
            );
          })}

          {/* Callout Line */}
          <svg viewBox="0 0 1080 1920" className="absolute inset-0 w-full h-full pointer-events-none">
            <circle
              cx={CALLOUT_ANCHOR.x}
              cy={CALLOUT_ANCHOR.y}
              r={12 + Math.sin(frame * 0.2) * 3}
              fill="#FAF3EB"
              stroke="#E86A58"
              strokeWidth="6"
            />
            <path
              d={CALLOUT_LINE}
              fill="none"
              stroke="#FAF3EB"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={evolvedLine.strokeDasharray}
              strokeDashoffset={evolvedLine.strokeDashoffset}
            />
          </svg>

          <div
            className="absolute right-10 top-[350px] text-right"
            style={{
              opacity: labelEnter,
              transform: `translateY(${interpolate(labelEnter, [0, 1], [16, 0])}px)`,
            }}
          >
            <div className="text-xl font-black tracking-[0.2em] text-[#F4C2A1]">
              LIGHT & CALLOUT
            </div>
            <div className="text-4xl font-black text-[#FAF3EB] drop-shadow-lg">
              商品を惹き立てる演出
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ==================== BEAT 2 (140..295f): DIAGONAL WIPE + COLOR GRADE + PiP ==================== */}
      {frame >= 140 && frame < 295 && (
        <AbsoluteFill
          className="z-10"
          style={{
            clipPath: `polygon(0% 0%, ${topX}% 0%, ${botX}% 100%, 0% 100%)`,
          }}
        >
          {/* Base: Desaturated RAW */}
          <OffthreadVideo
            src={flowBeautySerum}
            muted
            className="w-full h-full object-cover"
            style={{ filter: 'saturate(0.35) contrast(0.85) brightness(0.9)' }}
          />
          {/* Right/Top Reveal: Warm Cinematic Color Grade */}
          <AbsoluteFill
            style={{
              clipPath: `inset(0 0 0 ${colorSplitPct}%)`,
            }}
          >
            <OffthreadVideo
              src={flowBeautySerum}
              muted
              className="w-full h-full object-cover"
              style={{ filter: 'saturate(1.22) contrast(1.08) sepia(0.14)' }}
            />
          </AbsoluteFill>

          {/* Split Divider Line */}
          <div
            className="absolute inset-y-0 w-1.5 bg-[#FAF3EB] shadow-[0_0_24px_rgba(255,255,255,0.9)]"
            style={{ left: `${colorSplitPct}%` }}
          />

          <div className="absolute inset-x-10 bottom-24 flex items-end justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-2xl font-black text-[#F4C2A1]">
                <Palette className="w-6 h-6" />
                COLOR GRADING
              </div>
              <div className="mt-1 text-5xl font-black text-[#FAF3EB] drop-shadow-xl">
                商品の魅力が伝わる色へ
              </div>
            </div>

            {/* Circular PiP Reaction Window */}
            <div
              className="w-56 h-56 rounded-full overflow-hidden border-[6px] border-[#E86A58] shadow-2xl shrink-0"
              style={{
                opacity: pipEnter,
                transform: `scale(${interpolate(pipEnter, [0, 1], [0.3, 1])})`,
              }}
            >
              <OffthreadVideo src={flowTalkingCreator} muted className="w-full h-full object-cover" />
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ==================== BEAT 3 (280..420f): PUNCH-IN ZOOM + SPEED LINES ==================== */}
      {frame >= 280 && (
        <AbsoluteFill
          className="z-20"
          style={{
            transform: `translate(${shakeX}px, ${shakeY}px) scale(${punchScale})`,
          }}
        >
          <Img src={warmWorkspaceImg} className="w-full h-full object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(28,20,18,0.25) 0%, rgba(28,20,18,0.82) 85%)',
            }}
          />

          {/* Radial Comic Speed Lines */}
          <svg viewBox="0 0 1080 1920" className="absolute inset-0 w-full h-full pointer-events-none opacity-65">
            {SPEED_LINE_ANGLES.map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const inner = 360 + (idx % 3) * 55;
              const outer = 1150;
              const x1 = 540 + Math.cos(rad) * inner;
              const y1 = 960 + Math.sin(rad) * inner;
              const x2 = 540 + Math.cos(rad) * outer;
              const y2 = 960 + Math.sin(rad) * outer;
              return (
                <line
                  key={deg}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={idx % 2 === 0 ? '#FAF3EB' : '#F29F67'}
                  strokeWidth={idx % 3 === 0 ? 7 : 3}
                  strokeLinecap="round"
                />
              );
            })}
          </svg>

          {/* Center Kinetic Punch-in Headline */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-10"
            style={{
              opacity: burstEnter,
              transform: `scale(${interpolate(burstEnter, [0, 1], [1.45, 1])})`,
            }}
          >
            <div className="inline-flex items-center gap-2 text-2xl font-black tracking-[0.22em] text-[#FFD166]">
              <Zap className="w-7 h-7" />
              PUNCH-IN & VFX
            </div>
            <div className="mt-4 text-7xl font-black tracking-tight leading-tight text-[#FAF3EB] drop-shadow-2xl">
              一瞬で目を惹く
              <br />
              <span className="text-[#F29F67]">編集テクニック</span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Persistent Top Reel Label */}
      <div
        className="absolute top-0 inset-x-0 z-30 px-10 pt-16 flex items-center justify-between pointer-events-none"
        style={{
          opacity: headerEnter,
          transform: `translateY(${interpolate(headerEnter, [0, 1], [16, 0])}px)`,
        }}
      >
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#1C1412]/80 border border-[#F4C2A1]/40 backdrop-blur-md text-[#F4C2A1] text-2xl font-bold tracking-wider">
          {frame >= 280 ? <Clapperboard className="w-6 h-6 text-[#F29F67]" /> : <Sparkles className="w-6 h-6 text-[#F29F67]" />}
          02 · EDITING & COLOR CRAFT
        </div>
      </div>
    </AbsoluteFill>
  );
};
