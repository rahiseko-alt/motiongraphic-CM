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
import {
  Bot,
  Globe,
  Image,
  Mic,
  MonitorPlay,
  PenLine,
  Search,
  Share2,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Table,
} from 'lucide-react';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import flowBeautySerum from '../assets/flow_beauty_serum.mp4';
import warmWorkspaceImg from '../assets/warm_workspace_layers.jpg';
import irasutoyaHappy from '../assets/irasutoya_happy.jpg';

interface ServiceItem {
  num: string;
  title: string;
  desc: string;
  accent: string;
  Icon: React.FC<{ className?: string }>;
}

const SERVICES: ServiceItem[] = [
  { num: '01', title: 'ショート動画編集', desc: 'TikTok・リール・Shorts：カット、テロップ、BGM・効果音', accent: '#E86A58', Icon: Smartphone },
  { num: '02', title: 'YouTube動画編集', desc: '長尺動画の編集、切り抜き動画の制作', accent: '#F29F67', Icon: MonitorPlay },
  { num: '03', title: 'ライティング', desc: 'ブログ・SEO記事、商品紹介文、LP文章、シナリオ・台本', accent: '#F4C2A1', Icon: PenLine },
  { num: '04', title: 'データ入力・転記', desc: 'Excel入力、PDF・紙資料の転記、集計、リスト作成', accent: '#E86A58', Icon: Table },
  { num: '05', title: 'EC業務', desc: '商品情報の登録、商品リサーチ、出品作業に対応', accent: '#F29F67', Icon: ShoppingCart },
  { num: '06', title: 'リサーチ', desc: '市場・商品調査、SNS・インフルエンサー・配信状況調査', accent: '#F4C2A1', Icon: Search },
  { num: '07', title: '画像制作・編集', desc: 'SNS投稿画像、バナー、サムネイル、写真加工、書籍表紙', accent: '#E86A58', Icon: Image },
  { num: '08', title: 'ホームページ制作', desc: '企画から制作、公開まで一貫して対応', accent: '#F29F67', Icon: Globe },
  { num: '09', title: '文字起こし', desc: '音声・動画のテキスト化、OCRの文字校正', accent: '#F4C2A1', Icon: Mic },
  { num: '10', title: 'SNS運用代行', desc: '投稿の作成から運用のサポートまで対応', accent: '#E86A58', Icon: Share2 },
  { num: '11', title: 'AI活用支援', desc: '業務自動化（GAS等）、AI教材作成・評価、ツール支援', accent: '#F29F67', Icon: Bot },
];

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/**
 * 11 Capabilities presented with real video-editing transitions & effects:
 * - 0..115f:   Chapter 1 (01-03) — Diagonal Wipe + Picture-in-Picture video window
 * - 115..230f: Chapter 2 (04-08) — Iris Circle Wipe + Split-Screen & Sliding Lower-Thirds
 * - 230..335f: Chapter 3 (09-11) — Horizontal Shutter Wipe + Punch-in Zoom & Waveform
 * - 335..450f: Finale (01-11)   — Vertical Curtain Wipe revealing the complete 11-item summary
 */
export const SceneServicesCatalog: React.FC<{ globalFrameOffset?: number }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: SPRING_PRESETS.snappy });

  // Wipe 1 -> 2 (Iris circle wipe starting at frame 115)
  const irisProg = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: { damping: 24, stiffness: 120, overshootClamping: true },
  });
  const irisRadius = interpolate(irisProg, [0, 1], [0, 140]);

  // Wipe 2 -> 3 (Horizontal shutter wipe starting at frame 230)
  const shutterProg = spring({
    frame: Math.max(0, frame - 230),
    fps,
    config: { damping: 22, stiffness: 140, overshootClamping: true },
  });
  const shutterInset = interpolate(shutterProg, [0, 1], [100, 0]);

  // Wipe 3 -> Finale (Vertical curtain wipe starting at frame 335)
  const finaleProg = spring({
    frame: Math.max(0, frame - 335),
    fps,
    config: { damping: 22, stiffness: 130, overshootClamping: true },
  });
  const finaleTop = interpolate(finaleProg, [0, 1], [100, 0]);

  // Punch-in zoom for Chapter 3
  const p3Punch = spring({
    frame: Math.max(0, frame - 236),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  // PiP floating video motion for Chapter 1
  const pipEnter = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: SPRING_PRESETS.pop,
  });

  const renderBigCard = (item: ServiceItem, startFrame: number, idx: number) => {
    const enter = spring({
      frame: Math.max(0, frame - startFrame),
      fps,
      config: SPRING_PRESETS.pop,
    });
    const Icon = item.Icon;
    const xOffset = interpolate(enter, [0, 1], [idx % 2 === 0 ? -120 : 120, 0]);
    return (
      <div
        key={item.num}
        className="relative flex items-center gap-5 px-7 py-5 rounded-3xl bg-[#1C1412]/85 border border-[#F4C2A1]/35 backdrop-blur-xl shadow-2xl overflow-hidden"
        style={{
          opacity: enter,
          transform: `translateX(${xOffset}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
        }}
      >
        <div
          className="absolute left-0 top-0 bottom-0 w-2"
          style={{ backgroundColor: item.accent }}
        />
        <div
          className="shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-[#1C1412] shadow-lg"
          style={{ background: `linear-gradient(135deg, ${item.accent}, #FAF3EB)` }}
        >
          <Icon className="w-8 h-8" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-3">
            <span className="text-xl font-black" style={{ color: item.accent, fontVariantNumeric: 'tabular-nums' }}>
              {item.num}
            </span>
            <span className="text-4xl font-extrabold text-[#FAF3EB] tracking-tight">
              {item.title}
            </span>
          </div>
          <p className="mt-1.5 text-2xl font-medium text-[#EBD9C8] leading-snug">
            {item.desc}
          </p>
        </div>
      </div>
    );
  };

  return (
    <AbsoluteFill className="bg-[#1C1412] text-[#FAF3EB] overflow-hidden">
      {/* CHAPTER 1 (0..135f): Video & Creative (01-03) + PiP Wipe Window */}
      {frame < 135 && (
      <AbsoluteFill className="z-0 px-10 pt-52 pb-16 flex flex-col justify-between bg-[#1C1412]">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 80% 25%, rgba(232,106,88,0.28), transparent 55%)',
          }}
        />
        {/* Picture-in-Picture Editing Monitor */}
        <div
          className="relative z-10 flex items-center justify-between gap-6 mb-4"
          style={{
            opacity: pipEnter,
            transform: `scale(${interpolate(pipEnter, [0, 1], [0.85, 1])})`,
          }}
        >
          <div className="px-5 py-2 rounded-full bg-[#E86A58] text-[#FAF3EB] text-2xl font-extrabold tracking-wider shadow-lg">
            CHAPTER 01 · 映像・記事制作
          </div>
          <div className="relative w-52 h-80 rounded-3xl overflow-hidden border-4 border-[#F4C2A1] shadow-2xl shrink-0">
            <OffthreadVideo src={flowBeautySerum} muted className="w-full h-full object-cover" />
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#E86A58] text-xs font-black tracking-wider">
              PiP ワイプ
            </div>
          </div>
        </div>

        <div className="relative z-10 flex flex-col gap-5 my-auto">
          {SERVICES.slice(0, 3).map((item, i) => renderBigCard(item, 10 + i * 16, i))}
        </div>
      </AbsoluteFill>
      )}

      {/* CHAPTER 2 (115..250f): Iris Circle Wipe -> Business, EC, Research, Design, Web (04-08) */}
      {frame >= 115 && frame < 250 && (
        <AbsoluteFill
          className="z-10 px-10 pt-52 pb-14 flex flex-col justify-between bg-[#241916]"
          style={{ clipPath: `circle(${irisRadius}% at 50% 50%)` }}
        >
          <Img
            src={warmWorkspaceImg}
            className="absolute inset-0 w-full h-full object-cover opacity-15"
          />
          <div className="relative z-10 flex items-center justify-between mb-3">
            <div className="px-5 py-2 rounded-full bg-[#F29F67] text-[#1C1412] text-2xl font-extrabold tracking-wider shadow-lg">
              CHAPTER 02 · 実務・制作・Web
            </div>
            <span className="text-xl font-bold text-[#F4C2A1]/80 tracking-widest">
              IRIS WIPE
            </span>
          </div>

          <div className="relative z-10 flex flex-col gap-4 my-auto">
            {SERVICES.slice(3, 8).map((item, i) => {
              const enter = spring({
                frame: Math.max(0, frame - (124 + i * 12)),
                fps,
                config: SPRING_PRESETS.snappy,
              });
              const Icon = item.Icon;
              return (
                <div
                  key={item.num}
                  className="relative flex items-center gap-4 px-6 py-4 rounded-2xl bg-[#FAF3EB]/[0.07] border border-[#F4C2A1]/30 backdrop-blur-md"
                  style={{
                    opacity: enter,
                    transform: `translateX(${interpolate(enter, [0, 1], [-100, 0])}px)`,
                  }}
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-[#1C1412] shrink-0"
                    style={{ backgroundColor: item.accent }}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-lg font-black" style={{ color: item.accent }}>
                        {item.num}
                      </span>
                      <span className="text-3xl font-extrabold">{item.title}</span>
                    </div>
                    <p className="text-xl text-[#EBD9C8] truncate mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* CHAPTER 3 (230..355f): Horizontal Shutter Wipe + Punch-in Zoom -> Transcription, SNS, AI (09-11) */}
      {frame >= 230 && frame < 355 && (
        <AbsoluteFill
          className="z-20 px-10 pt-52 pb-16 flex flex-col justify-between bg-[#1C1412]"
          style={{
            clipPath: `inset(0 ${shutterInset}% 0 0)`,
            transform: `scale(${interpolate(p3Punch, [0, 1], [1.08, 1], clamp)})`,
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 25% 75%, rgba(242,159,103,0.28), transparent 55%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between mb-4">
            <div className="px-5 py-2 rounded-full bg-[#F4C2A1] text-[#1C1412] text-2xl font-extrabold tracking-wider shadow-lg">
              CHAPTER 03 · 音声・SNS・AI支援
            </div>
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-[#F29F67] shadow-xl">
              <Img src={irasutoyaHappy} className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-5 my-auto">
            {SERVICES.slice(8, 11).map((item, i) => renderBigCard(item, 238 + i * 14, i))}
          </div>
        </AbsoluteFill>
      )}

      {/* FINALE (335..450f): Vertical Curtain Wipe revealing ALL 11 capabilities together */}
      {frame >= 335 && (
        <AbsoluteFill
          className="z-30 px-9 pt-52 pb-10 flex flex-col justify-between bg-[#1C1412]"
          style={{ clipPath: `inset(${finaleTop}% 0 0 0)` }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 75% 20%, rgba(232,106,88,0.2), transparent 55%)',
            }}
          />
          <div className="relative z-10 flex-1 flex flex-col justify-between gap-2">
            {SERVICES.map((item, idx) => {
              const rowEnter = spring({
                frame: Math.max(0, frame - (342 + idx * 4)),
                fps,
                config: SPRING_PRESETS.snappy,
              });
              const Icon = item.Icon;
              return (
                <div
                  key={item.num}
                  className="flex items-center gap-4 px-5 py-2 rounded-2xl bg-[#FAF3EB]/[0.06] border border-[#FAF3EB]/15"
                  style={{
                    opacity: rowEnter,
                    transform: `translateY(${interpolate(rowEnter, [0, 1], [16, 0])}px)`,
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-[#1C1412] shrink-0"
                    style={{ background: `linear-gradient(135deg, ${item.accent}, #FAF3EB)` }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1 flex items-baseline gap-3">
                    <span className="text-base font-black" style={{ color: item.accent, fontVariantNumeric: 'tabular-nums' }}>
                      {item.num}
                    </span>
                    <span className="text-[28px] font-extrabold text-[#FAF3EB] shrink-0">
                      {item.title}
                    </span>
                    <span className="text-[18px] text-[#EBD9C8] truncate">{item.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* Persistent Top Header */}
      <div
        className="absolute top-0 inset-x-0 z-40 px-10 pt-14 flex items-end justify-between pointer-events-none"
        style={{
          opacity: headerEnter,
          transform: `translateY(${interpolate(headerEnter, [0, 1], [16, 0])}px)`,
        }}
      >
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1C1412]/85 border border-[#F29F67]/45 backdrop-blur-md text-[#F4C2A1] text-xl font-bold tracking-wider">
            <Sparkles className="w-5 h-5 text-[#F29F67]" />
            CAPABILITIES · 11 SERVICES
          </div>
          <h2 className="mt-2.5 text-[52px] font-extrabold tracking-tight leading-none">
            できること<span className="text-[#F29F67]">一覧</span>
          </h2>
        </div>
        <div
          className="text-right text-xl font-bold text-[#EBD9C8]/85 pb-1"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          全 <span className="text-3xl font-black text-[#F4C2A1]">11</span> 分野対応
        </div>
      </div>
    </AbsoluteFill>
  );
};
