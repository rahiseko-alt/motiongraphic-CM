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
import { Layers } from 'lucide-react';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import warmWorkspaceImg from '../assets/warm_workspace_layers.jpg';

const CURVE_PATH = 'M 16 128 C 90 120, 140 24, 230 56 C 300 82, 355 20, 440 18';

export const Scene05Parallax: React.FC = () => {
  const localFrame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headerEnter = spring({ frame: localFrame, fps, config: SPRING_PRESETS.snappy });

  // 3-layer parallax drift across scene duration (all layers stay strictly inside safe margins)
  const bgY = interpolate(localFrame, [0, durationInFrames], [0, -56]);
  const bgScale = interpolate(localFrame, [0, durationInFrames], [1.06, 1.14]);
  const midCardY = interpolate(localFrame, [0, durationInFrames], [24, -48]);
  const fgPillY = interpolate(localFrame, [0, durationInFrames], [0, -110]);

  const pathProgress = interpolate(localFrame, [24, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const evolved = evolvePath(pathProgress, CURVE_PATH);

  return (
    <AbsoluteFill className="bg-[#FAF3EB] text-[#1C1412] overflow-hidden">
      {/* Layer 1 (Back): Warm 3D Workspace Image with slow parallax */}
      <AbsoluteFill
        style={{
          transform: `translateY(${bgY}px) scale(${bgScale})`,
        }}
      >
        <Img src={warmWorkspaceImg} className="w-full h-full object-cover" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(250,243,235,0.92) 0%, rgba(250,243,235,0.28) 45%, rgba(28,20,18,0.78) 100%)',
          }}
        />
      </AbsoluteFill>

      {/* Header */}
      <div
        className="relative z-10 px-12 pt-20"
        style={{
          opacity: headerEnter,
          transform: `translateY(${interpolate(headerEnter, [0, 1], [24, 0])}px)`,
        }}
      >
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#1C1412] text-[#FAF3EB] text-2xl font-bold tracking-wider">
          <Layers className="w-6 h-6 text-[#F29F67]" />
          技 05 ／ パララックス（奥行き表現）
        </div>
        <h2 className="mt-6 text-6xl font-extrabold tracking-tight leading-tight text-[#1C1412]">
          手前と奥で速度を変え
          <br />
          立体感をつくる
        </h2>
      </div>

      {/* Layer 2 (Mid): Floating Glass Card with SVG Motion Curve */}
      <div
        className="relative z-20 mx-12 mt-auto mb-44 rounded-[36px] bg-[#1C1412]/80 border border-[#FAF3EB]/20 p-10 text-[#FAF3EB] backdrop-blur-xl shadow-2xl"
        style={{ transform: `translateY(${midCardY}px)` }}
      >
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold tracking-widest text-[#F29F67] uppercase">
            DEPTH LAYER · MID
          </span>
          <span className="text-lg font-semibold text-[#EBD9C8]/80">速度 ×1.4</span>
        </div>

        <svg viewBox="0 0 460 150" className="w-full h-40 mt-6 overflow-visible">
          <defs>
            <linearGradient id="warmCurve" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E86A58" />
              <stop offset="100%" stopColor="#F4C2A1" />
            </linearGradient>
          </defs>
          <path
            d={CURVE_PATH}
            fill="none"
            stroke="rgba(250,243,235,0.14)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d={CURVE_PATH}
            fill="none"
            stroke="url(#warmCurve)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={evolved.strokeDasharray}
            strokeDashoffset={evolved.strokeDashoffset}
          />
        </svg>

        <p className="mt-2 text-2xl text-[#EBD9C8] font-medium">
          背景・中景・前景を分けて平面に奥行きを出します
        </p>
      </div>

      {/* Layer 3 (Front): Fast-moving foreground tag */}
      <div
        className="absolute bottom-16 right-12 z-30 px-7 py-4 rounded-full bg-[#E86A58] text-[#FAF3EB] text-2xl font-bold shadow-xl"
        style={{ transform: `translateY(${fgPillY}px)` }}
      >
        前景レイヤー · 速度 ×2.2
      </div>
    </AbsoluteFill>
  );
};
