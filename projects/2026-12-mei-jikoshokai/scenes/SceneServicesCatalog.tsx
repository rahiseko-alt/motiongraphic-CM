import React from 'react';
import {
  AbsoluteFill,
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
import { useBeatSync, type AudioAnalysis } from '../../../src/shared/motion/useBeatSync';
import rawAnalysis from '../assets/audio_analysis.json';

const analysis = rawAnalysis as AudioAnalysis;

interface ServiceItem {
  num: string;
  title: string;
  desc: string;
  accent: string;
  Icon: React.FC<{ className?: string }>;
}

const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: 'ショート動画編集',
    desc: 'TikTok・リール・Shorts：カット、テロップ、BGM・効果音',
    accent: '#E86A58',
    Icon: Smartphone,
  },
  {
    num: '02',
    title: 'YouTube動画編集',
    desc: '長尺動画の編集、切り抜き動画の制作',
    accent: '#F29F67',
    Icon: MonitorPlay,
  },
  {
    num: '03',
    title: 'ライティング',
    desc: 'ブログ・SEO記事、商品紹介文、LP文章、シナリオ・台本',
    accent: '#F4C2A1',
    Icon: PenLine,
  },
  {
    num: '04',
    title: 'データ入力・転記',
    desc: 'Excel入力、PDF・紙資料の転記、集計、リスト作成',
    accent: '#E86A58',
    Icon: Table,
  },
  {
    num: '05',
    title: 'EC業務',
    desc: '商品情報の登録、商品リサーチ、出品作業に対応',
    accent: '#F29F67',
    Icon: ShoppingCart,
  },
  {
    num: '06',
    title: 'リサーチ',
    desc: '市場・商品調査、SNS・インフルエンサー・配信状況調査',
    accent: '#F4C2A1',
    Icon: Search,
  },
  {
    num: '07',
    title: '画像制作・編集',
    desc: 'SNS投稿画像、バナー、サムネイル、写真加工、書籍表紙',
    accent: '#E86A58',
    Icon: Image,
  },
  {
    num: '08',
    title: 'ホームページ制作',
    desc: '企画から制作、公開まで一貫して対応',
    accent: '#F29F67',
    Icon: Globe,
  },
  {
    num: '09',
    title: '文字起こし',
    desc: '音声・動画のテキスト化、OCRの文字校正',
    accent: '#F4C2A1',
    Icon: Mic,
  },
  {
    num: '10',
    title: 'SNS運用代行',
    desc: '投稿の作成から運用のサポートまで対応',
    accent: '#E86A58',
    Icon: Share2,
  },
  {
    num: '11',
    title: 'AI活用支援',
    desc: '業務自動化（GAS等）、AI教材作成・評価、ツール支援',
    accent: '#F29F67',
    Icon: Bot,
  },
];

const STAGGER = 14; // frames between each service card entrance

export const SceneServicesCatalog: React.FC<{ globalFrameOffset?: number }> = ({
  globalFrameOffset = 1380,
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

  const headerEnter = spring({ frame: localFrame, fps, config: SPRING_PRESETS.snappy });

  // Active highlight index sweeps down the 11 items in sync with the reveal,
  // then loops gently across the completed list.
  const activeIdx =
    localFrame < 20 + SERVICES.length * STAGGER
      ? Math.min(SERVICES.length - 1, Math.floor(Math.max(0, localFrame - 20) / STAGGER))
      : Math.floor((localFrame - (20 + SERVICES.length * STAGGER)) / 24) % SERVICES.length;

  return (
    <AbsoluteFill className="bg-[#1C1412] text-[#FAF3EB] px-9 pt-14 pb-10 flex flex-col overflow-hidden">
      {/* Beat-reactive warm radial backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 80% 20%, rgba(232, 106, 88, ${
            0.16 + bassEnergy * 0.22
          }), transparent 55%), radial-gradient(circle at 20% 80%, rgba(242, 159, 103, ${
            0.12 + beatPulse * 0.16
          }), transparent 55%)`,
        }}
      />

      {/* Subtle animated motion-graphic orbit ring in background */}
      <div
        className="absolute -right-44 top-1/3 w-[640px] h-[640px] rounded-full border border-[#F4C2A1]/10 pointer-events-none"
        style={{ transform: `rotate(${localFrame * 0.35}deg) scale(${1 + beatPulse * 0.03})` }}
      />

      {/* Header */}
      <div
        className="relative z-10 mb-5 flex items-end justify-between"
        style={{
          opacity: headerEnter,
          transform: `translateY(${interpolate(headerEnter, [0, 1], [20, 0])}px)`,
        }}
      >
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F29F67]/20 border border-[#F29F67]/45 text-[#F4C2A1] text-xl font-bold tracking-wider">
            <Sparkles className="w-5 h-5 text-[#F29F67]" />
            CAPABILITIES · 11 SERVICES
          </div>
          <h2 className="mt-3 text-[54px] font-extrabold tracking-tight leading-none">
            できること<span className="text-[#F29F67]">一覧</span>
          </h2>
        </div>
        <div
          className="text-right text-xl font-bold text-[#EBD9C8]/80 pb-1"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          全 <span className="text-3xl font-black text-[#F4C2A1]">11</span> 分野対応
        </div>
      </div>

      {/* 11-item Kinetic List */}
      <div className="relative z-10 flex-1 flex flex-col justify-between gap-2.5">
        {SERVICES.map((item, idx) => {
          const start = 18 + idx * STAGGER;
          const enter = spring({
            frame: Math.max(0, localFrame - start),
            fps,
            config: SPRING_PRESETS.pop,
          });
          const fromX = idx % 2 === 0 ? -90 : 90;
          const isActive = idx === activeIdx && localFrame >= start;
          const Icon = item.Icon;

          return (
            <div
              key={item.num}
              className="relative flex items-center gap-4 px-5 py-2.5 rounded-2xl border backdrop-blur-md overflow-hidden"
              style={{
                opacity: enter,
                transform: `translateX(${interpolate(enter, [0, 1], [fromX, 0])}px) scale(${
                  isActive ? 1.02 + beatPulse * 0.012 : 1
                })`,
                backgroundColor: isActive
                  ? 'rgba(242, 159, 103, 0.16)'
                  : 'rgba(250, 243, 235, 0.05)',
                borderColor: isActive
                  ? 'rgba(244, 194, 161, 0.7)'
                  : 'rgba(250, 243, 235, 0.12)',
              }}
            >
              {/* Animated accent bar on the left */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-2xl"
                style={{
                  backgroundColor: item.accent,
                  opacity: isActive ? 1 : 0.45,
                }}
              />

              {/* Icon Badge */}
              <div
                className="shrink-0 w-14 h-14 rounded-xl flex items-center justify-center text-[#1C1412] shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${item.accent}, #FAF3EB)`,
                  transform: isActive ? `rotate(${Math.sin(localFrame * 0.25) * 6}deg)` : undefined,
                }}
              >
                <Icon className="w-7 h-7" />
              </div>

              {/* Text Content */}
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2.5">
                  <span
                    className="text-lg font-black tracking-wider"
                    style={{ color: item.accent, fontVariantNumeric: 'tabular-nums' }}
                  >
                    {item.num}
                  </span>
                  <span className="text-[31px] font-extrabold tracking-tight text-[#FAF3EB] leading-tight">
                    {item.title}
                  </span>
                </div>
                <p className="text-[20px] font-medium text-[#EBD9C8] truncate leading-snug mt-0.5">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
