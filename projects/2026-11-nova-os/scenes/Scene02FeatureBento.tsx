import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { evolvePath } from '@remotion/paths';
import { Activity, Layers, Zap } from 'lucide-react';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import { useBeatSync, type AudioAnalysis } from '../../../src/shared/motion/useBeatSync';
import rawAnalysis from '../assets/audio_analysis.json';

const analysis = rawAnalysis as AudioAnalysis;

const CURVE_PATH = 'M 12 120 C 70 118, 105 32, 175 52 C 235 70, 275 18, 348 16';

export const Scene02FeatureBento: React.FC<{ globalFrameOffset?: number }> = ({
  globalFrameOffset = 300,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Offset analysis lookup if rendered as standalone scene starting at 0
  const { beatPulse, bassEnergy, rmsEnergy } = useBeatSync({
    ...analysis,
    beatFrames: analysis.beatFrames.map((f) => f - globalFrameOffset),
    rmsPerFrame: analysis.rmsPerFrame.slice(globalFrameOffset),
    bassEnergyPerFrame: analysis.bassEnergyPerFrame.slice(globalFrameOffset),
    highEnergyPerFrame: analysis.highEnergyPerFrame.slice(globalFrameOffset),
  });

  const headerEnter = spring({
    frame: localFrame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const card1 = spring({
    frame: Math.max(0, localFrame - 14),
    fps,
    config: SPRING_PRESETS.snappy,
  });
  const card2 = spring({
    frame: Math.max(0, localFrame - 28),
    fps,
    config: SPRING_PRESETS.snappy,
  });
  const card3 = spring({
    frame: Math.max(0, localFrame - 42),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const fpsCounter = Math.round(interpolate(card1, [0, 1], [0, 60]));
  const pathProgress = interpolate(localFrame, [48, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const evolved = evolvePath(pathProgress, CURVE_PATH);

  const barCount = 16;

  return (
    <AbsoluteFill className="bg-neutral-950 text-white p-16 flex flex-col justify-between overflow-hidden">
      {/* Beat-reactive ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 72% 35%, rgba(56, 189, 248, ${
            0.14 + bassEnergy * 0.22
          }), transparent 58%)`,
        }}
      />

      {/* Top Headline */}
      <div
        className="relative z-10 flex items-end justify-between"
        style={{
          opacity: headerEnter,
          transform: `translateY(${interpolate(headerEnter, [0, 1], [24, 0])}px)`,
        }}
      >
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-sm font-semibold tracking-wider text-sky-300 uppercase">
            <Layers className="w-4 h-4" /> Pure Code Architecture
          </span>
          <h2 className="mt-4 text-6xl font-extrabold tracking-tight">
            Every pixel. Frame-locked.
          </h2>
        </div>
        <div className="text-right text-neutral-400 text-lg font-medium">
          Zero filmed footage · Hardware-smooth H.264
        </div>
      </div>

      {/* 3-Card Bento Grid */}
      <div className="relative z-10 grid grid-cols-3 gap-8 h-[580px] mt-10">
        {/* Card 1: 60 FPS Counter */}
        <div
          className="rounded-3xl bg-white/[0.04] border border-white/10 p-10 flex flex-col justify-between backdrop-blur-md"
          style={{
            opacity: card1,
            transform: `translateY(${interpolate(card1, [0, 1], [40, 0])}px) scale(${
              1 + beatPulse * 0.015
            })`,
          }}
        >
          <div className="w-12 h-12 rounded-2xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div
              className="text-8xl font-extrabold tracking-tighter"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {fpsCounter}
              <span className="text-3xl font-bold text-sky-400 ml-2">FPS</span>
            </div>
            <p className="mt-4 text-xl text-neutral-300 font-medium leading-relaxed">
              Fluid spring physics tuned for mobile & desktop decoders.
            </p>
          </div>
        </div>

        {/* Card 2: Beat-Locked Equalizer */}
        <div
          className="rounded-3xl bg-white/[0.04] border border-white/10 p-10 flex flex-col justify-between backdrop-blur-md"
          style={{
            opacity: card2,
            transform: `translateY(${interpolate(card2, [0, 1], [40, 0])}px)`,
          }}
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-2xl bg-violet-500/20 border border-violet-400/30 flex items-center justify-center text-violet-300">
              <Activity className="w-6 h-6" />
            </div>
            <span className="text-sm font-semibold text-violet-300 tracking-wider uppercase">
              128 BPM Sync
            </span>
          </div>

          <div className="flex items-end justify-between gap-2 h-48 px-2">
            {Array.from({ length: barCount }).map((_, idx) => {
              const wave = Math.sin(localFrame * 0.14 + idx * 0.65) * 0.5 + 0.5;
              const energy = Math.min(1, 0.2 + rmsEnergy * 0.55 + bassEnergy * 0.35 * wave);
              const heightPct = Math.round(energy * 100);
              return (
                <div
                  key={idx}
                  className="flex-1 rounded-full bg-gradient-to-t from-violet-500 to-sky-300"
                  style={{ height: `${heightPct}%` }}
                />
              );
            })}
          </div>

          <p className="text-xl text-neutral-300 font-medium leading-relaxed">
            Pre-analyzed librosa beat & bass stems drive every cut.
          </p>
        </div>

        {/* Card 3: Vector Path Draw-On */}
        <div
          className="rounded-3xl bg-white/[0.04] border border-white/10 p-10 flex flex-col justify-between backdrop-blur-md"
          style={{
            opacity: card3,
            transform: `translateY(${interpolate(card3, [0, 1], [40, 0])}px)`,
          }}
        >
          <div className="text-sm font-semibold text-emerald-300 tracking-wider uppercase">
            Vector Motion Curve
          </div>

          <div className="my-auto">
            <svg viewBox="0 0 360 140" className="w-full h-40 overflow-visible">
              <defs>
                <linearGradient id="curveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
              <path
                d={CURVE_PATH}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d={CURVE_PATH}
                fill="none"
                stroke="url(#curveGrad)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={evolved.strokeDasharray}
                strokeDashoffset={evolved.strokeDashoffset}
              />
            </svg>
          </div>

          <p className="text-xl text-neutral-300 font-medium leading-relaxed">
            Crisp SVG paths & typography rendered from lossless PNG frames.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
