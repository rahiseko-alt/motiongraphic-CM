import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Sparkles } from 'lucide-react';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import { useBeatSync, type AudioAnalysis } from '../../../src/shared/motion/useBeatSync';
import rawAnalysis from '../assets/audio_analysis.json';

const analysis = rawAnalysis as AudioAnalysis;

export const Scene03HeroFinale: React.FC<{ globalFrameOffset?: number }> = ({
  globalFrameOffset = 600,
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

  const flashOpacity = interpolate(localFrame, [0, 12], [0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const badgeEnter = spring({
    frame: Math.max(0, localFrame - 8),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const heroEnter = spring({
    frame: Math.max(0, localFrame - 18),
    fps,
    config: SPRING_PRESETS.hero,
  });

  const taglineEnter = spring({
    frame: Math.max(0, localFrame - 42),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  const outroFade = interpolate(localFrame, [265, 299], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const orbScale = 1 + bassEnergy * 0.25 + beatPulse * 0.08;

  return (
    <AbsoluteFill
      className="bg-neutral-950 text-white flex items-center justify-center overflow-hidden"
      style={{ opacity: outroFade }}
    >
      {/* Glowing Mesh Gradient Orb */}
      <div
        className="absolute w-[820px] h-[820px] rounded-full blur-[120px] opacity-55"
        style={{
          transform: `scale(${orbScale})`,
          background:
            'conic-gradient(from 140deg at 50% 50%, #38bdf8, #818cf8, #c084fc, #38bdf8)',
        }}
      />

      {/* Center Lockup */}
      <div className="relative z-10 flex flex-col items-center text-center px-16">
        <div
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-sm font-semibold tracking-[0.2em] uppercase text-sky-200"
          style={{
            opacity: badgeEnter,
            transform: `translateY(${interpolate(badgeEnter, [0, 1], [16, 0])}px)`,
          }}
        >
          <Sparkles className="w-4 h-4 text-sky-300" />
          v1.0 · Ready to Ship
        </div>

        <h1
          className="mt-8 text-[168px] font-extrabold tracking-tighter leading-none"
          style={{
            opacity: heroEnter,
            transform: `scale(${interpolate(heroEnter, [0, 1], [0.88, 1]) * (1 + beatPulse * 0.015)})`,
          }}
        >
          NOVA OS
        </h1>

        <p
          className="mt-8 text-4xl font-bold tracking-wide text-neutral-200"
          style={{
            opacity: taglineEnter,
            transform: `translateY(${interpolate(taglineEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          思考の速度で、動く映像を。
        </p>
      </div>

      {/* Initial beat flash */}
      <AbsoluteFill
        className="bg-white pointer-events-none"
        style={{ opacity: flashOpacity }}
      />
    </AbsoluteFill>
  );
};
