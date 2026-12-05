import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Activity, ArrowRightLeft } from 'lucide-react';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import { useBeatSync, type AudioAnalysis } from '../../../src/shared/motion/useBeatSync';
import rawAnalysis from '../assets/audio_analysis.json';

const analysis = rawAnalysis as AudioAnalysis;

export const Scene04BeatTransition: React.FC<{ globalFrameOffset?: number }> = ({
  globalFrameOffset = 960,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { beatPulse, bassEnergy, rmsEnergy } = useBeatSync({
    ...analysis,
    beatFrames: analysis.beatFrames.map((f) => f - globalFrameOffset),
    rmsPerFrame: analysis.rmsPerFrame.slice(globalFrameOffset),
    bassEnergyPerFrame: analysis.bassEnergyPerFrame.slice(globalFrameOffset),
    highEnergyPerFrame: analysis.highEnergyPerFrame.slice(globalFrameOffset),
  });

  const headerEnter = spring({ frame: localFrame, fps, config: SPRING_PRESETS.snappy });

  // Beat-locked transition card swap at frame 180 (3.0s)
  const swapProgress = spring({
    frame: Math.max(0, localFrame - 180),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const cardAX = interpolate(swapProgress, [0, 1], [0, -1080]);
  const cardBX = interpolate(swapProgress, [0, 1], [1080, 0]);
  const isTransitionPhase = localFrame >= 180;

  return (
    <AbsoluteFill className="bg-[#1C1412] text-[#FAF3EB] px-12 py-20 flex flex-col justify-between overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 30% 45%, rgba(242, 159, 103, ${
            0.14 + bassEnergy * 0.24
          }), transparent 62%)`,
        }}
      />

      {/* Header */}
      <div
        className="relative z-10"
        style={{
          opacity: headerEnter,
          transform: `translateY(${interpolate(headerEnter, [0, 1], [24, 0])}px)`,
        }}
      >
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#F29F67]/20 border border-[#F29F67]/45 text-[#F4C2A1] text-2xl font-bold tracking-wider">
          {isTransitionPhase ? (
            <ArrowRightLeft className="w-6 h-6" />
          ) : (
            <Activity className="w-6 h-6" />
          )}
          {isTransitionPhase ? '技 06 ／ トランジション' : '技 05 ／ 音ハメ（120 BPM 同期）'}
        </div>
        <h2 className="mt-6 text-6xl font-extrabold tracking-tight leading-tight">
          {isTransitionPhase ? '場面を滑らかに繋ぐ' : '音のリズムにぴったり合わせる'}
        </h2>
      </div>

      {/* Equalizer Card (Always visible, reacting live to BGM) */}
      <div
        className="relative z-10 rounded-[36px] bg-[#FAF3EB]/[0.06] border border-[#FAF3EB]/15 p-10 backdrop-blur-xl"
        style={{
          transform: `scale(${1 + beatPulse * 0.018})`,
        }}
      >
        <div className="flex items-center justify-between mb-8">
          <span className="text-xl font-bold tracking-widest text-[#F29F67] uppercase">
            05 · BEAT-LOCKED AUDIO
          </span>
          <span
            className="text-2xl font-extrabold text-[#FAF3EB]"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            120 BPM
          </span>
        </div>

        <div className="flex items-end justify-between gap-2.5 h-56">
          {Array.from({ length: 16 }).map((_, idx) => {
            const wave = Math.sin(localFrame * 0.16 + idx * 0.55) * 0.5 + 0.5;
            const energy = Math.min(1, 0.18 + rmsEnergy * 0.55 + bassEnergy * 0.35 * wave);
            return (
              <div
                key={idx}
                className="flex-1 rounded-full bg-gradient-to-t from-[#E86A58] via-[#F29F67] to-[#FAF3EB]"
                style={{ height: `${Math.round(energy * 100)}%` }}
              />
            );
          })}
        </div>
      </div>

      {/* Sliding Transition Showcase */}
      <div className="relative z-10 h-72 overflow-hidden">
        <div
          className="absolute inset-0 rounded-[36px] bg-[#FAF3EB] text-[#1C1412] p-10 flex flex-col justify-center"
          style={{ transform: `translateX(${cardAX}px)` }}
        >
          <div className="text-xl font-bold tracking-widest text-[#D97757] uppercase">
            SCENE A · BEAT CUT
          </div>
          <div className="mt-3 text-4xl font-extrabold">
            拍に合わせてカット・拡大・強調
          </div>
        </div>

        <div
          className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-[#E86A58] to-[#D97757] text-[#FAF3EB] p-10 flex flex-col justify-center"
          style={{ transform: `translateX(${cardBX}px)` }}
        >
          <div className="text-xl font-bold tracking-widest text-[#FAF3EB]/80 uppercase">
            06 · SPRING TRANSITION
          </div>
          <div className="mt-3 text-4xl font-extrabold">
            次の話題へ途切れなくスライド接続
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
