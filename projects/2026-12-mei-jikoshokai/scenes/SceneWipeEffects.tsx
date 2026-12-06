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
import { Bell, CheckCircle2, Clapperboard, Zap } from 'lucide-react';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import warmWorkspaceImg from '../assets/warm_workspace_layers.jpg';
import flowBeautySerum from '../assets/flow_beauty_serum.mp4';
import flowTalkingCreator from '../assets/flow_talking_creator.mp4';

const SPEED_LINE_ANGLES = Array.from({ length: 24 }, (_, i) => (i * 360) / 24);

/**
 * 技 07: 編集ソフト定番エフェクト集
 * 前半: 斜めワイプ切替 ＋ テレビ風 丸ワイプ（PiP リアクション枠）
 * 後半: パンチインズーム ＋ 集中線 ＋ スマホ通知 UI ポップアップ
 */
export const SceneWipeEffects: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const isPhase2 = frame >= 180;

  // Phase 1 (0..180): Diagonal Wipe sweep (progress 0 -> 1 between frames 18..112)
  const wipeProg = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 24, stiffness: 85, overshootClamping: true },
  });
  // Diagonal edge spans from x = -40%..140% (top edge leads bottom edge by 35%)
  const topX = interpolate(wipeProg, [0, 1], [-5, 140]);
  const botX = topX - 35;
  const diagDividerOpacity = interpolate(wipeProg, [0, 0.08, 0.9, 1], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Circular PiP wipe enter (frame 28)
  const pipEnter = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: SPRING_PRESETS.pop,
  });
  const pipBubbleEnter = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: SPRING_PRESETS.pop,
  });

  // Phase 2 (180..360): Punch-in zoom + subtle shake + comic speed lines + phone notifications
  const p2Frame = Math.max(0, frame - 180);
  const punchZoom = spring({
    frame: p2Frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });
  const bgScale = isPhase2 ? interpolate(punchZoom, [0, 1], [1.0, 1.14]) : 1.04;
  const shakeAmp = isPhase2
    ? interpolate(p2Frame, [0, 16], [10, 0], { extrapolateRight: 'clamp' })
    : 0;
  const shakeX = Math.sin(p2Frame * 2.6) * shakeAmp;
  const shakeY = Math.cos(p2Frame * 3.1) * shakeAmp * 0.6;

  // Step-rotate speed lines every 6 frames for authentic variety-show energy
  const speedStep = Math.floor(p2Frame / 6) * 5;
  const speedLinesOpacity = isPhase2
    ? interpolate(p2Frame, [0, 10, 160, 180], [0, 0.55, 0.45, 0.25], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const notif1Enter = spring({
    frame: Math.max(0, p2Frame - 14),
    fps,
    config: SPRING_PRESETS.pop,
  });
  const notif2Enter = spring({
    frame: Math.max(0, p2Frame - 48),
    fps,
    config: SPRING_PRESETS.pop,
  });

  return (
    <AbsoluteFill className="bg-[#1C1412] text-[#FAF3EB] overflow-hidden select-none">
      {/* Base Layer: Workspace image (visible before diagonal wipe) */}
      <AbsoluteFill
        style={{
          transform: `scale(${bgScale}) translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        <Img src={warmWorkspaceImg} className="w-full h-full object-cover" />
      </AbsoluteFill>

      {/* Diagonal Wipe Revealed Layer: Beauty Serum Video */}
      <AbsoluteFill
        style={{
          clipPath: isPhase2
            ? undefined
            : `polygon(0% 0%, ${topX}% 0%, ${botX}% 100%, 0% 100%)`,
          transform: `scale(${bgScale}) translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        <OffthreadVideo
          src={flowBeautySerum}
          muted
          className="w-full h-full object-cover"
          style={{ filter: 'saturate(1.18) contrast(1.04)' }}
        />
      </AbsoluteFill>

      {/* Glowing Diagonal Wipe Seam Line */}
      {!isPhase2 && (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
          style={{ opacity: diagDividerOpacity }}
        >
          <line
            x1={topX}
            y1={0}
            x2={botX}
            y2={100}
            stroke="#FAF3EB"
            strokeWidth="1.2"
          />
        </svg>
      )}

      {/* Readability Top & Bottom Gradients */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(28,20,18,0.72) 0%, transparent 28%, transparent 66%, rgba(28,20,18,0.85) 100%)',
        }}
      />

      {/* ==================== PHASE 1: TV CIRCULAR PiP WIPE ==================== */}
      {!isPhase2 && (
        <>
          {/* Speech Bubble pointing to Circular Wipe */}
          <div
            className="absolute left-10 bottom-[310px] z-20 px-6 py-4 rounded-3xl bg-[#FAF3EB] text-[#1C1412] border-4 border-[#E86A58] shadow-2xl text-3xl font-black"
            style={{
              opacity: pipBubbleEnter,
              transform: `scale(${interpolate(pipBubbleEnter, [0, 1], [0.7, 1])})`,
            }}
          >
            斜めワイプ＋丸ワイプ！
          </div>

          {/* Circular PiP Frame (Safe right-10 bottom-44) */}
          <div
            className="absolute right-10 bottom-44 z-20 flex flex-col items-center"
            style={{
              opacity: pipEnter,
              transform: `scale(${interpolate(pipEnter, [0, 1], [0.55, 1])})`,
            }}
          >
            <div className="w-[300px] h-[300px] rounded-full overflow-hidden border-[8px] border-[#FAF3EB] ring-4 ring-[#E86A58] shadow-2xl bg-[#1C1412] relative">
              <OffthreadVideo
                src={flowTalkingCreator}
                muted
                style={{
                  position: 'absolute',
                  top: -58,
                  left: 0,
                  width: 300,
                  height: 534,
                }}
              />
            </div>
            <div className="relative z-10 -mt-5 px-5 py-1.5 rounded-full bg-[#E86A58] text-[#FAF3EB] text-xl font-extrabold tracking-wider shadow-lg border-2 border-[#FAF3EB]">
              丸ワイプ（PiP）
            </div>
          </div>
        </>
      )}

      {/* ==================== PHASE 2: COMIC SPEED LINES + NOTIFICATION UI ==================== */}
      {isPhase2 && (
        <>
          {/* Radial Speed Lines (集中線) */}
          <svg
            viewBox="0 0 1080 1920"
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            style={{ opacity: speedLinesOpacity }}
          >
            <g transform={`translate(540, 960) rotate(${speedStep})`}>
              {SPEED_LINE_ANGLES.map((deg, idx) => {
                const innerR = idx % 2 === 0 ? 440 : 510;
                const outerR = 1220;
                const rad = (deg * Math.PI) / 180;
                const x1 = Math.cos(rad) * innerR;
                const y1 = Math.sin(rad) * innerR;
                const x2 = Math.cos(rad) * outerR;
                const y2 = Math.sin(rad) * outerR;
                return (
                  <line
                    key={deg}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#FAF3EB"
                    strokeWidth={idx % 3 === 0 ? 10 : 5}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>
          </svg>

          {/* Smartphone Notification Popups (Safe inset-x-10) */}
          <div className="absolute inset-x-10 top-[210px] z-20 flex flex-col gap-5">
            <div
              className="rounded-3xl bg-[#FAF3EB]/95 text-[#1C1412] p-6 shadow-2xl border border-white flex items-center gap-5"
              style={{
                opacity: notif1Enter,
                transform: `translateY(${interpolate(notif1Enter, [0, 1], [-50, 0])}px) scale(${interpolate(
                  notif1Enter,
                  [0, 1],
                  [0.92, 1]
                )})`,
              }}
            >
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-[#E86A58] text-[#FAF3EB] flex items-center justify-center shadow-md">
                <Bell className="w-8 h-8" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between text-lg font-bold text-[#8A6D5E]">
                  <span>メッセージ通知</span>
                  <span>たった今</span>
                </div>
                <div className="mt-1 text-3xl font-extrabold text-[#1C1412] leading-snug">
                  このテンポ最高！次回もお願いします
                </div>
              </div>
            </div>

            <div
              className="rounded-3xl bg-[#1C1412]/90 text-[#FAF3EB] p-6 shadow-2xl border border-[#F4C2A1]/40 backdrop-blur-md flex items-center gap-5"
              style={{
                opacity: notif2Enter,
                transform: `translateY(${interpolate(notif2Enter, [0, 1], [-50, 0])}px) scale(${interpolate(
                  notif2Enter,
                  [0, 1],
                  [0.92, 1]
                )})`,
              }}
            >
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-[#F29F67] text-[#1C1412] flex items-center justify-center shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between text-lg font-bold text-[#F4C2A1]">
                  <span>制作ステータス</span>
                  <span>60fps 最適化済み</span>
                </div>
                <div className="mt-1 text-3xl font-extrabold text-[#FAF3EB] leading-snug">
                  修正対応・高画質納品まで完了
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Top Skill Tag (Always safely inside top-0 inset-x-0 px-10 pt-16) */}
      <div
        className="absolute top-0 inset-x-0 z-30 px-10 pt-16"
        style={{
          opacity: headerEnter,
          transform: `translateY(${interpolate(headerEnter, [0, 1], [20, 0])}px)`,
        }}
      >
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#1C1412]/85 border border-[#F4C2A1]/45 backdrop-blur-md text-[#F4C2A1] text-2xl font-bold tracking-wider shadow-lg">
          {isPhase2 ? (
            <Zap className="w-6 h-6 text-[#FFD166]" />
          ) : (
            <Clapperboard className="w-6 h-6 text-[#F29F67]" />
          )}
          {isPhase2
            ? '技 07 ／ 集中線・ズーム＆通知UI'
            : '技 07 ／ 斜めワイプ＆丸ワイプ（PiP）'}
        </div>
      </div>

      {/* Bottom Caption Pill (Safe bottom-16) */}
      <div className="absolute inset-x-10 bottom-16 z-30 text-center">
        <div className="inline-block px-7 py-4 rounded-2xl bg-[#1C1412]/85 border border-[#FAF3EB]/20 backdrop-blur-md text-3xl font-extrabold text-[#FAF3EB] shadow-xl">
          {isPhase2
            ? 'パンチイン・集中線・スマホ通知UIで目を引く'
            : '編集ソフト定番のワイプ切替・丸枠リアクション'}
        </div>
      </div>
    </AbsoluteFill>
  );
};
