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
import { TvBangTelop, TvKiranTelop } from '../components/TvTelop';
import flowTalkingCreator from '../assets/flow_talking_creator.mp4';

/**
 * Voice-synced timing for flow_talking_creator.mp4 (Veo 3.1 Fast, 7.93s, lip-synced Japanese voice).
 * Source speech segments (silencedetect -35dB): 0.13–2.03s「視聴者の目が止まる編集には…」,
 * 2.43–3.69s「ここが超重要！」, 4.14–6.85s「思わず手が止まる編集、お任せください！」.
 * The clip is trimmed by VIDEO_TRIM_SEC and sped up by VIDEO_RATE so the whole line fits in 6s
 * (scene time = (source - trim) / rate). Telops lead each voice onset by ~4 frames.
 */
const VIDEO_TRIM_SEC = 0.1;
const VIDEO_RATE = 1.15;
const BANG_START = 118; // voice「ここが超重要！」≈ frame 122
const KIRAN_START = 207; // voice「思わず手が止まる編集…」≈ frame 211

export const Scene02TelopEasing: React.FC<{ globalFrameOffset?: number }> = () => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({
    frame: localFrame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Variety accent burst lines when "バーン！" hits
  const burstProgress = spring({
    frame: Math.max(0, localFrame - BANG_START),
    fps,
    config: { damping: 14, stiffness: 220 },
  });
  const burstOpacity = interpolate(
    localFrame,
    [BANG_START, BANG_START + 10, KIRAN_START - 25, KIRAN_START - 5],
    [0, 0.9, 0.9, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  const isKiranPhase = localFrame >= KIRAN_START;

  // Normal conversational subtitle while she says「視聴者の目が止まる編集には…」(voice ≈ frame 1–100)
  const introSubOpacity = interpolate(localFrame, [0, 6, 102, 112], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill className="bg-[#1C1412] text-[#FAF3EB] overflow-hidden">
      {/* Talking creator video with her lip-synced voice (BGM is ducked in Composition.tsx) */}
      <OffthreadVideo
        src={flowTalkingCreator}
        trimBefore={Math.round(VIDEO_TRIM_SEC * fps)}
        playbackRate={VIDEO_RATE}
        className="w-full h-full object-cover"
      />

      {/* Warm top & bottom readability gradients */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(28,20,18,0.68) 0%, rgba(28,20,18,0.0) 26%, rgba(28,20,18,0.0) 60%, rgba(28,20,18,0.78) 100%)',
        }}
      />

      {/* Top Skill Tag */}
      <div
        className="relative z-10 px-10 pt-16"
        style={{
          opacity: headerEnter,
          transform: `translateY(${interpolate(headerEnter, [0, 1], [20, 0])}px)`,
        }}
      >
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#1C1412]/80 border border-[#F4C2A1]/45 backdrop-blur-md text-[#F4C2A1] text-2xl font-bold tracking-wider shadow-lg">
          <Sparkles className="w-6 h-6 text-[#F29F67]" />
          {isKiranPhase
            ? '技 02 ／ 光沢「キラーン」テロップ'
            : '技 01 ／ テレビ風「バーン！」テロップ'}
        </div>
      </div>

      {/* Lower-third TV / Shorts Telop Stage */}
      <div className="absolute inset-x-0 bottom-28 z-20 px-10 flex flex-col items-center text-center">
        {/* Phase 0: Conversational normal subtitle */}
        {localFrame < BANG_START && (
          <div
            className="px-7 py-3.5 rounded-2xl bg-[#1C1412]/80 border border-[#FAF3EB]/25 backdrop-blur-md text-4xl font-bold text-[#FAF3EB] shadow-xl"
            style={{ opacity: introSubOpacity }}
          >
            視聴者の目が止まる編集には…
          </div>
        )}

        {/* Phase 1 (BANG_START..KIRAN_START): TV Variety "バーン！" Pop Telop + radial accent lines */}
        {localFrame >= BANG_START && localFrame < KIRAN_START && (
          <div className="relative flex flex-col items-center">
            {/* Comic/Variety radial accent ticks */}
            <svg
              viewBox="0 0 400 180"
              className="w-[460px] h-40 -mb-10 pointer-events-none"
              style={{
                opacity: burstOpacity,
                transform: `scale(${interpolate(burstProgress, [0, 1], [0.6, 1.05])})`,
              }}
            >
              {[
                [200, 30, 200, 6],
                [130, 42, 114, 18],
                [270, 42, 286, 18],
                [75, 70, 48, 52],
                [325, 70, 352, 52],
              ].map(([x1, y1, x2, y2], idx) => (
                <line
                  key={idx}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#F29F67"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              ))}
            </svg>

            <TvBangTelop
              text="ここが超重要！"
              startFrame={BANG_START}
              fontSize={88}
              fillColor="#FFF8F0"
              strokeColor="#E86A58"
              shadowColor="#1C1412"
            />
            <div className="mt-5 px-5 py-2 rounded-full bg-[#1C1412]/80 text-[#F4C2A1] text-2xl font-bold backdrop-blur-sm">
              要点を太フチ＋弾む動きで強調
            </div>
          </div>
        )}

        {/* Phase 2 (KIRAN_START..360): TV "キラーン✨" Shine Sweep Telop */}
        {localFrame >= KIRAN_START && (
          <div className="flex flex-col items-center">
            <TvKiranTelop
              text="思わず手が止まる編集"
              startFrame={KIRAN_START}
              fontSize={66}
            />
            <div className="mt-5 px-5 py-2 rounded-full bg-[#1C1412]/80 text-[#FAF3EB] text-2xl font-bold backdrop-blur-sm">
              光のスイープ＋キラッと装飾で視線を誘導
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
