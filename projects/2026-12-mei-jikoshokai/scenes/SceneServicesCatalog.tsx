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
import { evolvePath } from '@remotion/paths';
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
  Icon: React.FC<{ className?: string; style?: React.CSSProperties }>;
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
const ACCENT_CURVE = 'M 0 90 C 260 10, 520 150, 960 30';

/**
 * 11 Capabilities presented with cardless, high-craft motion graphics & video-editing wipes:
 * - 0..135f:   Chapter 1 (01-03) — Full-bleed kinetic typography + circular PiP video wipe
 * - 115..250f: Chapter 2 (04-08) — Iris Circle Wipe + animated hairline editorial rows + sweeping SVG curve
 * - 230..355f: Chapter 3 (09-11) — Horizontal Shutter Wipe + Punch-in Zoom + pulsing concentric rings
 * - 335..450f: Finale (01-11)   — Vertical Curtain Wipe revealing the cardless 11-service editorial index
 */
export const SceneServicesCatalog: React.FC<{ globalFrameOffset?: number }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: SPRING_PRESETS.snappy });

  const irisProg = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: { damping: 24, stiffness: 120, overshootClamping: true },
  });
  const irisRadius = interpolate(irisProg, [0, 1], [0, 140]);

  const shutterProg = spring({
    frame: Math.max(0, frame - 230),
    fps,
    config: { damping: 22, stiffness: 140, overshootClamping: true },
  });
  const shutterInset = interpolate(shutterProg, [0, 1], [100, 0]);

  const finaleProg = spring({
    frame: Math.max(0, frame - 335),
    fps,
    config: { damping: 22, stiffness: 130, overshootClamping: true },
  });
  const finaleTop = interpolate(finaleProg, [0, 1], [100, 0]);

  const p3Punch = spring({
    frame: Math.max(0, frame - 236),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  const pipEnter = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: SPRING_PRESETS.pop,
  });

  const ch2Curve = evolvePath(
    interpolate(frame, [120, 210], [0, 1], clamp),
    ACCENT_CURVE
  );

  // Cardless kinetic typography row (big number + giant title + animated underline sweep)
  const renderKineticBlock = (
    item: ServiceItem,
    startFrame: number,
    darkText = false
  ) => {
    const enter = spring({
      frame: Math.max(0, frame - startFrame),
      fps,
      config: SPRING_PRESETS.pop,
    });
    const Icon = item.Icon;
    const textMain = darkText ? '#1C1412' : '#FAF3EB';
    const textSub = darkText ? '#4E3C35' : '#EBD9C8';
    const ruleColor = darkText ? 'rgba(28,20,18,0.18)' : 'rgba(250,243,235,0.2)';

    return (
      <div
        key={item.num}
        className="relative py-5"
        style={{
          opacity: enter,
          transform: `translateX(${interpolate(enter, [0, 1], [-80, 0])}px)`,
        }}
      >
        <div className="flex items-center gap-6">
          <span
            className="text-5xl font-black tracking-tighter shrink-0"
            style={{ color: item.accent, fontVariantNumeric: 'tabular-nums' }}
          >
            {item.num}
          </span>
          <Icon className="w-10 h-10 shrink-0" style={{ color: item.accent }} />
          <div className="min-w-0 flex-1">
            <div
              className="text-5xl font-black tracking-tight leading-none"
              style={{ color: textMain }}
            >
              {item.title}
            </div>
            <p className="mt-2.5 text-2xl font-semibold leading-snug" style={{ color: textSub }}>
              {item.desc}
            </p>
          </div>
        </div>
        {/* Animated kinetic underline sweep */}
        <div className="mt-5 h-[3px] w-full overflow-hidden" style={{ backgroundColor: ruleColor }}>
          <div
            className="h-full"
            style={{
              width: `${Math.round(enter * 100)}%`,
              backgroundColor: item.accent,
            }}
          />
        </div>
      </div>
    );
  };

  return (
    <AbsoluteFill className="bg-[#1C1412] text-[#FAF3EB] overflow-hidden">
      {/* CHAPTER 1 (0..135f): Full-bleed Kinetic Typography + Circular PiP Video Wipe */}
      {frame < 135 && (
        <AbsoluteFill className="z-0 px-11 pt-52 pb-16 flex flex-col justify-between bg-[#1C1412]">
          <div
            className="absolute -right-28 top-32 w-[620px] h-[620px] rounded-full blur-[120px] opacity-35 pointer-events-none"
            style={{ background: 'radial-gradient(circle, #E86A58, transparent 70%)' }}
          />

          <div className="relative z-10 flex items-center justify-between gap-6">
            <div>
              <div className="text-xl font-black tracking-[0.22em] text-[#E86A58] uppercase">
                CHAPTER 01 · CREATIVE
              </div>
              <div className="mt-1 text-3xl font-extrabold text-[#FAF3EB]">
                映像・記事制作
              </div>
            </div>

            {/* Circular Masked PiP Wipe */}
            <div
              className="relative w-56 h-56 rounded-full overflow-hidden border-4 border-[#F4C2A1] shadow-2xl shrink-0"
              style={{
                opacity: pipEnter,
                transform: `scale(${interpolate(pipEnter, [0, 1], [0.4, 1])})`,
              }}
            >
              <OffthreadVideo src={flowBeautySerum} muted className="w-full h-full object-cover" />
              <div className="absolute bottom-3 inset-x-0 text-center text-xs font-black tracking-widest text-white drop-shadow">
                PiP WIPE
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-3 my-auto">
            {SERVICES.slice(0, 3).map((item, i) => renderKineticBlock(item, 8 + i * 16))}
          </div>
        </AbsoluteFill>
      )}

      {/* CHAPTER 2 (115..250f): Iris Circle Wipe -> Cardless Editorial Rows + Sweeping SVG Curve */}
      {frame >= 115 && frame < 250 && (
        <AbsoluteFill
          className="z-10 px-11 pt-52 pb-14 flex flex-col justify-between bg-[#241916]"
          style={{ clipPath: `circle(${irisRadius}% at 50% 50%)` }}
        >
          <Img
            src={warmWorkspaceImg}
            className="absolute inset-0 w-full h-full object-cover opacity-15"
          />

          {/* Sweeping decorative motion curve */}
          <svg
            viewBox="0 0 960 160"
            className="absolute inset-x-10 bottom-10 w-[960px] h-32 opacity-30 pointer-events-none"
          >
            <path
              d={ACCENT_CURVE}
              fill="none"
              stroke="#F29F67"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={ch2Curve.strokeDasharray}
              strokeDashoffset={ch2Curve.strokeDashoffset}
            />
          </svg>

          <div className="relative z-10 flex items-baseline justify-between">
            <div>
              <div className="text-xl font-black tracking-[0.22em] text-[#F29F67] uppercase">
                CHAPTER 02 · PRODUCTION & WEB
              </div>
              <div className="mt-1 text-3xl font-extrabold text-[#FAF3EB]">
                実務・制作・Web
              </div>
            </div>
            <span className="text-lg font-bold text-[#F4C2A1]/70 tracking-widest">
              IRIS WIPE
            </span>
          </div>

          <div className="relative z-10 flex flex-col justify-between my-auto">
            {SERVICES.slice(3, 8).map((item, i) => {
              const enter = spring({
                frame: Math.max(0, frame - (124 + i * 11)),
                fps,
                config: SPRING_PRESETS.snappy,
              });
              const Icon = item.Icon;
              return (
                <div
                  key={item.num}
                  className="py-4 border-b border-[#FAF3EB]/15 last:border-b-0 flex items-center gap-5"
                  style={{
                    opacity: enter,
                    transform: `translateX(${interpolate(enter, [0, 1], [90, 0])}px)`,
                  }}
                >
                  <span
                    className="text-3xl font-black shrink-0"
                    style={{ color: item.accent, fontVariantNumeric: 'tabular-nums' }}
                  >
                    {item.num}
                  </span>
                  <Icon className="w-8 h-8 shrink-0" style={{ color: item.accent }} />
                  <div className="min-w-0 flex-1">
                    <div className="text-4xl font-black text-[#FAF3EB] tracking-tight">
                      {item.title}
                    </div>
                    <p className="text-xl font-medium text-[#EBD9C8] truncate mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* CHAPTER 3 (230..355f): Horizontal Shutter Wipe + Punch-in Zoom on Warm Cream Canvas */}
      {frame >= 230 && frame < 355 && (
        <AbsoluteFill
          className="z-20 px-11 pt-52 pb-16 flex flex-col justify-between bg-[#FAF3EB] text-[#1C1412]"
          style={{
            clipPath: `inset(0 ${shutterInset}% 0 0)`,
            transform: `scale(${interpolate(p3Punch, [0, 1], [1.08, 1], clamp)})`,
          }}
        >
          {/* Pulsing concentric orbit rings */}
          <div
            className="absolute -left-36 bottom-12 w-[560px] h-[560px] rounded-full border-[3px] border-[#E86A58]/20 pointer-events-none"
            style={{ transform: `rotate(${frame * 0.5}deg)` }}
          />
          <div
            className="absolute -left-20 bottom-28 w-[420px] h-[420px] rounded-full border-[2px] border-[#F29F67]/30 pointer-events-none"
            style={{ transform: `rotate(${-frame * 0.7}deg)` }}
          />

          <div className="relative z-10 flex items-center justify-between">
            <div>
              <div className="text-xl font-black tracking-[0.22em] text-[#E86A58] uppercase">
                CHAPTER 03 · AI & GROWTH
              </div>
              <div className="mt-1 text-3xl font-extrabold text-[#1C1412]">
                音声・SNS・AI支援
              </div>
            </div>
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-[#E86A58] shadow-xl">
              <Img src={irasutoyaHappy} className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-3 my-auto">
            {SERVICES.slice(8, 11).map((item, i) => renderKineticBlock(item, 238 + i * 14, true))}
          </div>
        </AbsoluteFill>
      )}

      {/* FINALE (335..450f): Vertical Curtain Wipe revealing cardless 11-item Editorial Index */}
      {frame >= 335 && (
        <AbsoluteFill
          className="z-30 px-11 pt-52 pb-10 flex flex-col justify-between bg-[#1C1412]"
          style={{ clipPath: `inset(${finaleTop}% 0 0 0)` }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 80% 25%, rgba(232,106,88,0.22), transparent 55%)',
            }}
          />
          <div className="relative z-10 flex-1 flex flex-col justify-between">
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
                  className="flex items-center gap-4 py-2.5 border-b border-[#FAF3EB]/12 last:border-b-0"
                  style={{
                    opacity: rowEnter,
                    transform: `translateY(${interpolate(rowEnter, [0, 1], [14, 0])}px)`,
                  }}
                >
                  <span
                    className="text-xl font-black w-9 shrink-0"
                    style={{ color: item.accent, fontVariantNumeric: 'tabular-nums' }}
                  >
                    {item.num}
                  </span>
                  <Icon className="w-6 h-6 shrink-0" style={{ color: item.accent }} />
                  <span className="text-[30px] font-black text-[#FAF3EB] shrink-0 tracking-tight">
                    {item.title}
                  </span>
                  <span className="text-[19px] font-medium text-[#EBD9C8] truncate">
                    {item.desc}
                  </span>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* Persistent Top Header */}
      <div
        className="absolute top-0 inset-x-0 z-40 px-11 pt-14 flex items-end justify-between pointer-events-none"
        style={{
          opacity: headerEnter,
          transform: `translateY(${interpolate(headerEnter, [0, 1], [16, 0])}px)`,
        }}
      >
        <div>
          <div
            className="inline-flex items-center gap-2 text-xl font-black tracking-[0.2em] uppercase"
            style={{ color: frame >= 230 && frame < 355 ? '#E86A58' : '#F29F67' }}
          >
            <Sparkles className="w-5 h-5" />
            CAPABILITIES · 11 SERVICES
          </div>
          <h2
            className="mt-1.5 text-[54px] font-black tracking-tight leading-none"
            style={{ color: frame >= 230 && frame < 355 ? '#1C1412' : '#FAF3EB' }}
          >
            できること<span className="text-[#E86A58]">一覧</span>
          </h2>
        </div>
        <div
          className="text-right text-xl font-bold pb-1"
          style={{
            fontVariantNumeric: 'tabular-nums',
            color: frame >= 230 && frame < 355 ? '#1C1412' : '#EBD9C8',
          }}
        >
          全 <span className="text-3xl font-black text-[#E86A58]">11</span> 分野対応
        </div>
      </div>
    </AbsoluteFill>
  );
};
