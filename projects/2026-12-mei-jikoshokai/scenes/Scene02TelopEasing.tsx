import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Sparkles } from 'lucide-react';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import { AnimatedTelop, TELOP_STYLES } from '../components/TelopCatalog';
import flowTalkingCreator from '../assets/flow_talking_creator.mp4';

const BEAT = 30; // 120 BPM @ 60fps
const SOLO_START = 30;
const GRID_START = SOLO_START + TELOP_STYLES.length * BEAT; // 270

/**
 * 技 01・02: telop range showcase.
 * 8 telop designs hit one per beat, then all 8 assemble into a catalog grid
 * to say "どんなテイストのテロップも作れます".
 */
export const Scene02TelopEasing: React.FC<{ globalFrameOffset?: number }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const introOpacity = interpolate(frame, [4, 10, 24, SOLO_START], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const soloIndex = Math.floor((frame - SOLO_START) / BEAT);
  const inSolo = frame >= SOLO_START && frame < GRID_START;
  const current = inSolo ? TELOP_STYLES[soloIndex] : undefined;
  const beatLocal = (frame - SOLO_START) % BEAT;

  // Beat flash on every telop hit
  const flash = inSolo ? interpolate(beatLocal, [0, 6], [0.35, 0], { extrapolateRight: 'clamp' }) : 0;

  const gridDim = interpolate(frame, [GRID_START - 4, GRID_START + 10], [0, 0.72], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const captionEnter = spring({
    frame: Math.max(0, frame - (GRID_START + 36)),
    fps,
    config: SPRING_PRESETS.pop,
  });

  return (
    <AbsoluteFill className="bg-[#1C1412] text-[#FAF3EB] overflow-hidden">
      <AbsoluteFill>
        <OffthreadVideo src={flowTalkingCreator} muted className="w-full h-full object-cover" />
      </AbsoluteFill>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(28,20,18,0.68) 0%, rgba(28,20,18,0.0) 26%, rgba(28,20,18,0.0) 55%, rgba(28,20,18,0.8) 100%)',
        }}
      />
      <div className="absolute inset-0 bg-[#1C1412] pointer-events-none" style={{ opacity: gridDim }} />
      <div className="absolute inset-0 bg-white pointer-events-none" style={{ opacity: flash }} />

      {/* Top Skill Tag */}
      <div
        className="absolute top-0 inset-x-0 z-30 px-10 pt-16 flex items-center justify-between"
        style={{
          opacity: headerEnter,
          transform: `translateY(${interpolate(headerEnter, [0, 1], [20, 0])}px)`,
        }}
      >
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#1C1412]/80 border border-[#F4C2A1]/45 backdrop-blur-md text-[#F4C2A1] text-2xl font-bold tracking-wider shadow-lg">
          <Sparkles className="w-6 h-6 text-[#F29F67]" />
          技 01・02 ／ テロップ表現
        </div>
        {current && (
          <div className="px-5 py-2.5 rounded-full bg-[#1C1412]/80 text-[#FAF3EB] text-2xl font-extrabold tracking-wider" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {current.id}<span className="text-[#FAF3EB]/50"> / 08</span>
          </div>
        )}
      </div>

      {/* Intro line */}
      {frame < SOLO_START && (
        <div className="absolute inset-x-0 bottom-40 z-20 flex justify-center" style={{ opacity: introOpacity }}>
          <div className="px-7 py-3.5 rounded-2xl bg-[#1C1412]/80 border border-[#FAF3EB]/25 backdrop-blur-md text-4xl font-bold shadow-xl">
            テロップは、どんなテイストでも。
          </div>
        </div>
      )}

      {/* Solo: one telop per beat */}
      {current && (
        <div className="absolute inset-x-0 bottom-36 z-20 px-10 flex flex-col items-center">
          <AnimatedTelop
            key={current.id}
            style={current}
            fontSize={current.id === '01' ? 92 : 100}
            startFrame={SOLO_START + soloIndex * BEAT}
            exitFrame={SOLO_START + (soloIndex + 1) * BEAT}
          />
          <div className="mt-14 px-5 py-2 rounded-full bg-[#1C1412]/85 text-[#F4C2A1] text-3xl font-bold tracking-wider">
            {current.label}
          </div>
        </div>
      )}

      {/* Grid: all 8 together */}
      {frame >= GRID_START && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-10">
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 w-full">
            {TELOP_STYLES.map((s, i) => (
              <div key={s.id} className="flex justify-center items-center h-[140px]">
                <AnimatedTelop style={s} fontSize={s.id === '01' ? 48 : 56} startFrame={GRID_START + i * 3} />
              </div>
            ))}
          </div>
          <div
            className="mt-16 text-5xl font-extrabold tracking-tight text-center"
            style={{
              opacity: captionEnter,
              transform: `translateY(${interpolate(captionEnter, [0, 1], [30, 0])}px)`,
            }}
          >
            動画の雰囲気に合わせて
            <br />
            <span className="text-[#F29F67]">テロップを作り分けます</span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
