import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import { useBeatSync, type AudioAnalysis } from '../../../src/shared/motion/useBeatSync';
import rawAnalysis from '../assets/audio_analysis.json';

const analysis = rawAnalysis as AudioAnalysis;

interface Cue {
  start: number;
  end: number;
  text: string;
  sub?: string;
  theme: 'cream' | 'espresso' | 'coral';
  sizeClass: string;
}

// 120 BPM = 30 frames per beat. Total 240 frames (4.0s).
const CUES: Cue[] = [
  { start: 0, end: 45, text: 'はじめまして', theme: 'cream', sizeClass: 'text-[88px]' },
  { start: 45, end: 75, text: '動画編集を', theme: 'espresso', sizeClass: 'text-[96px]' },
  { start: 75, end: 105, text: 'しています', theme: 'cream', sizeClass: 'text-[96px]' },
  { start: 105, end: 150, text: '丁寧な設計で', theme: 'coral', sizeClass: 'text-[92px]' },
  { start: 150, end: 240, text: '伝わる映像を', sub: 'EDITING SKILL CATALOG', theme: 'espresso', sizeClass: 'text-[96px]' },
];

const THEME_STYLES: Record<Cue['theme'], string> = {
  cream: 'bg-[#FAF3EB] text-[#1C1412]',
  espresso: 'bg-[#1C1412] text-[#FAF3EB]',
  coral: 'bg-[#E86A58] text-[#FAF3EB]',
};

export const Scene01Opener: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { beatPulse } = useBeatSync(analysis);

  const cue = CUES.find((c) => frame >= c.start && frame < c.end) ?? CUES[CUES.length - 1];
  const localFrame = Math.max(0, frame - cue.start);

  const enter = spring({
    frame: localFrame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const translateY = interpolate(enter, [0, 1], [36, 0]);
  const scale = interpolate(enter, [0, 1], [0.88, 1]) * (1 + beatPulse * 0.025);

  return (
    <AbsoluteFill
      className={`${THEME_STYLES[cue.theme]} flex flex-col items-center justify-center px-12 overflow-hidden select-none`}
    >
      <div
        className="text-center font-extrabold tracking-tight leading-tight"
        style={{
          opacity: enter,
          transform: `translateY(${translateY}px) scale(${scale})`,
        }}
      >
        <div className={cue.sizeClass}>{cue.text}</div>
        {cue.sub && (
          <div className="mt-8 inline-block px-6 py-2.5 rounded-full bg-[#FAF3EB]/15 border border-[#FAF3EB]/25 text-2xl font-semibold tracking-[0.22em] text-[#F4C2A1]">
            {cue.sub}
          </div>
        )}
      </div>

      <div className="absolute bottom-14 text-lg font-semibold tracking-[0.25em] opacity-45">
        WARM EDITORIAL · 120 BPM
      </div>
    </AbsoluteFill>
  );
};
