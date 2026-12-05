import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CheckCircle2 } from 'lucide-react';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import { useBeatSync, type AudioAnalysis } from '../../../src/shared/motion/useBeatSync';
import rawAnalysis from '../assets/audio_analysis.json';
import flowRibbonsVideo from '../assets/flow_ribbons.mp4';

const analysis = rawAnalysis as AudioAnalysis;

const SKILLS = [
  '01 テレビ風テロップ',
  '02 光沢・強調演出',
  '03 商品エフェクト',
  '04 色の設計',
  '05 音ハメ',
  '06 トランジション',
  '07 パララックス',
];

export const Scene06Closing: React.FC<{ globalFrameOffset?: number }> = ({
  globalFrameOffset = 1680,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { beatPulse, bassEnergy } = useBeatSync({
    ...analysis,
    beatFrames: analysis.beatFrames.map((f) => f - globalFrameOffset),
    rmsPerFrame: analysis.rmsPerFrame.slice(globalFrameOffset),
    bassEnergyPerFrame: analysis.bassEnergyPerFrame.slice(globalFrameOffset),
    highEnergyPerFrame: analysis.highEnergyPerFrame.slice(globalFrameOffset),
  });

  const titleEnter = spring({
    frame: Math.max(0, localFrame - 10),
    fps,
    config: SPRING_PRESETS.hero,
  });

  const outroFade = interpolate(localFrame, [430, 479], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const orbScale = 1 + bassEnergy * 0.22 + beatPulse * 0.06;

  return (
    <AbsoluteFill
      className="bg-[#1C1412] text-[#FAF3EB] px-12 py-24 flex flex-col justify-between overflow-hidden"
      style={{ opacity: outroFade }}
    >
      {/* Google Flow video softly blended behind warm gradient */}
      <OffthreadVideo
        src={flowRibbonsVideo}
        muted
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[820px] rounded-full blur-[130px] opacity-45 pointer-events-none"
        style={{
          transform: `scale(${orbScale})`,
          background:
            'conic-gradient(from 120deg at 50% 50%, #E86A58, #F29F67, #F4C2A1, #E86A58)',
        }}
      />

      {/* Top Badge */}
      <div className="relative z-10 text-center">
        <span className="inline-block px-6 py-2 rounded-full bg-[#FAF3EB]/10 border border-[#FAF3EB]/20 text-xl font-bold tracking-[0.2em] text-[#F4C2A1] uppercase">
          7 SKILLS CATALOG
        </span>
      </div>

      {/* 7 Skills Summary Pills */}
      <div className="relative z-10 flex flex-wrap justify-center gap-4 my-auto">
        {SKILLS.map((skill, idx) => {
          const pillEnter = spring({
            frame: Math.max(0, localFrame - (16 + idx * 8)),
            fps,
            config: SPRING_PRESETS.snappy,
          });
          return (
            <div
              key={skill}
              className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-[#FAF3EB]/10 border border-[#FAF3EB]/20 backdrop-blur-md text-2xl font-bold text-[#FAF3EB]"
              style={{
                opacity: pillEnter,
                transform: `translateY(${interpolate(pillEnter, [0, 1], [24, 0])}px)`,
              }}
            >
              <CheckCircle2 className="w-6 h-6 text-[#F29F67]" />
              {skill}
            </div>
          );
        })}
      </div>

      {/* Polite Closing Message */}
      <div
        className="relative z-10 text-center"
        style={{
          opacity: titleEnter,
          transform: `translateY(${interpolate(titleEnter, [0, 1], [28, 0])}px)`,
        }}
      >
        <div className="text-5xl font-extrabold tracking-tight leading-snug">
          ご覧いただき
          <br />
          ありがとうございました
        </div>
        <p className="mt-6 text-2xl font-medium text-[#EBD9C8]">
          ご要望と納期に合わせて、一本ずつ丁寧にお作りします。
        </p>
      </div>
    </AbsoluteFill>
  );
};
