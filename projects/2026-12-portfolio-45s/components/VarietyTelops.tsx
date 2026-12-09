import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_SANS, FONT_SERIF } from '../assets/assets';

export type VarietyTelopStyle =
  | 'itteq_glow'        // 1. イッテQ型（赤×白ツートン＋白→灰→黒シャドウ）＋グローイン
  | 'suidau_slide'      // 2. 水曜日のダウンタウン型（字間詰め極太明朝＋黒白斜め座布団）＋横スライド
  | 'golden_focus'      // 3. ゴールデン決め型（巨大金オレンジ＋白＋濃赤＋3D影）＋動く集中線
  | 'godtan_sparkle'    // 4. ゴッドタン型（鮮やかシアン塗り＋白→灰影→白外縁）＋キラキラ星パーティクル
  | 'pop_pink_music'    // 5. ポップピンク外フチ型（白文字＋ビビッドピンク太外フチ＋立体影）＋音符＆キラッ
  | 'variety_sunburst'  // 6. 王道赤金決め型（斜め-3deg 巨大赤グラデ＋白＋金外フチ）＋回転サンバースト
  | 'info_orange_speed' // 7. 情報バラエティ帯型（オレンジ座布団＋極太白黒袋文字）＋スピード線スワイプ
  | 'pop_green_stagger' // 8. 緑×黄ポップ2色型（文字ごとに色・サイズ強弱）＋1文字ずつポップ
  | 'tsukkomi_confetti';// 9. 超特大ツッコミ決め型（画面幅90%級・金黄＋極太黒3D影）＋カラフル紙吹雪＋集中線

export interface VarietyPhrase {
  text: string;
  keyword?: string; // Highlighted prefix/substring for 2-tone styles
  startFrame: number;
  endFrame: number;
  style: VarietyTelopStyle;
}

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

/** Moving Manga/TV Variety Focus Lines (動く集中線) */
const FocusLinesOverlay: React.FC<{ frame: number; color?: string; opacity?: number }> = ({
  frame,
  color = '#111116',
  opacity = 0.72,
}) => {
  const step = Math.floor(frame / 3); // Crisp 20fps anime/TV variety jitter feel
  const lineCount = 52;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {Array.from({ length: lineCount }).map((_, i) => {
          const angle = ((i / lineCount) * Math.PI * 2) + (step % 5) * 0.045;
          const seed = Math.sin(i * 12.9898 + step * 78.233) * 43758.5453;
          const rnd = seed - Math.floor(seed);
          const innerR = 460 + rnd * 190;
          const outerR = 1350;
          const spread = 0.014 + rnd * 0.016;
          const cx = 540;
          const cy = 920;
          const x1 = cx + Math.cos(angle) * innerR;
          const y1 = cy + Math.sin(angle) * innerR;
          const x2 = cx + Math.cos(angle - spread) * outerR;
          const y2 = cy + Math.sin(angle - spread) * outerR;
          const x3 = cx + Math.cos(angle + spread) * outerR;
          const y3 = cy + Math.sin(angle + spread) * outerR;
          return <polygon key={i} points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`} fill={color} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Rotating TV Variety Sunburst / Halo (回転サンバースト・後光放射) */
const SunburstOverlay: React.FC<{ frame: number }> = ({ frame }) => {
  const rot = frame * 1.1;
  const rays = 18;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen', opacity: 0.42 }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="sbGrad" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFF7A8" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#FFAE00" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FF6A00" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform={`translate(540, 1080) rotate(${rot})`}>
          {Array.from({ length: rays }).map((_, i) => {
            const a1 = (i / rays) * Math.PI * 2;
            const a2 = a1 + (Math.PI / rays) * 0.72;
            const r = 1350;
            return (
              <polygon
                key={i}
                points={`0,0 ${Math.cos(a1) * r},${Math.sin(a1) * r} ${Math.cos(a2) * r},${Math.sin(a2) * r}`}
                fill="url(#sbGrad)"
              />
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Sparkle Star Particles (キラキラ星パーティクル) */
const SparkleOverlay: React.FC<{ frame: number; color?: string }> = ({ frame, color = '#FFF57A' }) => {
  const stars = [
    { x: 140, y: 1280, s: 1.1, d: 0 },
    { x: 930, y: 1320, s: 1.3, d: 4 },
    { x: 240, y: 1560, s: 0.9, d: 8 },
    { x: 860, y: 1580, s: 1.15, d: 2 },
    { x: 120, y: 1450, s: 0.75, d: 10 },
    { x: 960, y: 1460, s: 0.85, d: 6 },
    { x: 540, y: 1240, s: 1.0, d: 5 },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {stars.map((st, idx) => {
          const pulse = 0.45 + 0.55 * Math.abs(Math.sin((frame - st.d) * 0.16));
          const rot = (frame + idx * 15) * 2.2;
          const sc = st.s * pulse;
          return (
            <g key={idx} transform={`translate(${st.x}, ${st.y}) rotate(${rot}) scale(${sc})`}>
              <path
                d="M 0 -36 L 9 -9 L 36 0 L 9 9 L 0 36 L -9 9 L -36 0 L -9 -9 Z"
                fill={color}
                stroke="#FFFFFF"
                strokeWidth="3"
              />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Colorful TV Variety Confetti Burst (カラフル紙吹雪) */
const ConfettiOverlay: React.FC<{ frame: number }> = ({ frame }) => {
  const colors = ['#FF3B5C', '#FFD400', '#00D2FF', '#4CD964', '#FF7A00', '#FFFFFF'];
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {Array.from({ length: 28 }).map((_, i) => {
          const seed = Math.sin(i * 91.7) * 10000;
          const r = seed - Math.floor(seed);
          const x = 60 + r * 960 + Math.sin(frame * 0.12 + i) * 32;
          const startY = -60 - (i % 7) * 140;
          const y = startY + frame * (18 + (i % 5) * 4);
          const rot = frame * (6 + (i % 4) * 3) + i * 40;
          return (
            <rect
              key={i}
              x={x}
              y={y % 1980}
              width={22 + (i % 3) * 8}
              height={12 + (i % 2) * 6}
              fill={colors[i % colors.length]}
              transform={`rotate(${rot} ${x} ${y % 1980})`}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Horizontal Speed Lines Swipe (スピード線) */
const SpeedLinesOverlay: React.FC<{ frame: number }> = ({ frame }) => {
  const fade = interpolate(frame, [0, 18], [0.75, 0], { extrapolateRight: 'clamp' });
  if (fade <= 0.02) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity: fade }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {Array.from({ length: 14 }).map((_, i) => {
          const y = 1220 + i * 36;
          const x = interpolate(frame, [0, 18], [-400 - (i % 4) * 140, 1200]);
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={320 + (i % 3) * 160}
              height={i % 2 === 0 ? 8 : 4}
              fill={i % 3 === 0 ? '#FFD447' : '#FFFFFF'}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/**
 * 9-Style Oversized Authentic Japanese TV Variety Telop + Effect Showcase Engine
 * Every single phrase renders a completely distinct TV broadcast style + matching visual effect!
 */
export const VarietyTelopShowcase: React.FC<{
  phrases: VarietyPhrase[];
  bottom?: number;
}> = ({ phrases, bottom = 270 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = phrases.find((p) => frame >= p.startFrame && frame < p.endFrame);
  if (!active) return null;

  const localF = frame - active.startFrame;
  const remainF = active.endFrame - frame;

  const pop = spring({
    frame: localF,
    fps,
    config: { damping: 14, stiffness: 320, mass: 0.65 },
  });
  const exitOp = interpolate(remainF, [0, 5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const slideX = interpolate(localF, [0, 10], [-280, 0], { easing: EASE_OUT, extrapolateRight: 'clamp' });
  const glowFlash = interpolate(localF, [0, 10], [1, 0], { extrapolateRight: 'clamp' });

  const renderStyle = () => {
    switch (active.style) {
      // 1. イッテQ型（赤×白ツートン＋白フチ→灰影→黒影）＋グローイン
      case 'itteq_glow': {
        const kw = active.keyword ?? active.text.slice(0, 2);
        const rest = active.text.slice(kw.length);
        return (
          <div
            style={{
              transform: `scale(${interpolate(pop, [0, 1], [0.86, 1])})`,
              filter: glowFlash > 0.05 ? `brightness(${1 + glowFlash * 1.4}) drop-shadow(0 0 ${glowFlash * 28}px #FFF)` : undefined,
            }}
          >
            <svg width="1040" height="210" viewBox="0 0 1040 210" style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id="itteqRed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF5A4E" />
                  <stop offset="52%" stopColor="#E61919" />
                  <stop offset="100%" stopColor="#A60000" />
                </linearGradient>
              </defs>
              {/* Black deep shadow */}
              <text x="520" y="152" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="110" fill="#000" stroke="#000" strokeWidth="34" strokeLinejoin="round" paintOrder="stroke fill">
                <tspan fontSize="136">{kw}</tspan>{rest}
              </text>
              {/* Gray mid shadow (イッテQ特有の灰シャドウ) */}
              <text x="520" y="144" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="110" fill="#6E727A" stroke="#6E727A" strokeWidth="28" strokeLinejoin="round" paintOrder="stroke fill">
                <tspan fontSize="136">{kw}</tspan>{rest}
              </text>
              {/* Crisp white outline */}
              <text x="520" y="138" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="110" fill="#FFF" stroke="#FFF" strokeWidth="18" strokeLinejoin="round" paintOrder="stroke fill">
                <tspan fontSize="136">{kw}</tspan>{rest}
              </text>
              {/* Two-tone red + white fill */}
              <text x="520" y="138" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="110">
                <tspan fontSize="136" fill="url(#itteqRed)">{kw}</tspan>
                <tspan fill="#FFFFFF">{rest}</tspan>
              </text>
            </svg>
          </div>
        );
      }

      // 2. 水曜日のダウンタウン型（字間詰め極太明朝＋黒白枠・斜め座布団）＋横スライドイン
      case 'suidau_slide': {
        return (
          <div
            style={{
              transform: `translate3d(${slideX}px, 0, 0) skewX(-7deg)`,
              background: 'linear-gradient(180deg, #1A1A22 0%, #09090D 100%)',
              border: '6px solid #FFFFFF',
              boxShadow: '0 12px 0 rgba(0,0,0,0.75), inset 0 0 0 3px #D82424',
              padding: '20px 56px',
            }}
          >
            <div
              style={{
                transform: 'skewX(7deg)',
                fontFamily: FONT_SERIF,
                fontWeight: 900,
                fontSize: 112,
                letterSpacing: '-0.06em',
                color: '#FFFFFF',
                textShadow: '0 6px 0 #000',
                whiteSpace: 'nowrap',
              }}
            >
              {active.text}
            </div>
          </div>
        );
      }

      // 3. ゴールデン決め型（巨大金〜オレンジグラデ＋白中フチ＋濃赤外フチ＋3D影）＋動く集中線
      case 'golden_focus': {
        return (
          <div style={{ transform: `scale(${interpolate(pop, [0, 1], [0.68, 1])}) rotate(-3deg)` }}>
            <svg width="1060" height="240" viewBox="0 0 1060 240" style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id="goldPunch" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFF97A" />
                  <stop offset="48%" stopColor="#FFC400" />
                  <stop offset="100%" stopColor="#FF6A00" />
                </linearGradient>
              </defs>
              <text x="530" y="178" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="148" fill="#000" stroke="#000" strokeWidth="44" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="530" y="162" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="148" fill="#9E0B0F" stroke="#9E0B0F" strokeWidth="36" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="530" y="162" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="148" fill="#FFF" stroke="#FFF" strokeWidth="18" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="530" y="162" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="148" fill="url(#goldPunch)">{active.text}</text>
            </svg>
          </div>
        );
      }

      // 4. ゴッドタン型（鮮やかシアンブルー塗り＋白縁→灰影→白外縁）＋キラキラ星パーティクル
      case 'godtan_sparkle': {
        return (
          <div style={{ transform: `scale(${interpolate(pop, [0, 1], [0.8, 1])})` }}>
            <svg width="1040" height="210" viewBox="0 0 1040 210" style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id="godCyan" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4CE8FF" />
                  <stop offset="100%" stopColor="#0088E8" />
                </linearGradient>
              </defs>
              <text x="520" y="150" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="122" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="38" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="520" y="144" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="122" fill="#5A6475" stroke="#5A6475" strokeWidth="28" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="520" y="138" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="122" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="16" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="520" y="138" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="122" fill="url(#godCyan)">{active.text}</text>
            </svg>
          </div>
        );
      }

      // 5. ポップピンク外フチ型（白文字＋ビビッドピンク太外フチ＋立体影）
      case 'pop_pink_music': {
        return (
          <div style={{ transform: `scale(${interpolate(pop, [0, 1], [0.76, 1])}) rotate(1.5deg)` }}>
            <svg width="1040" height="210" viewBox="0 0 1040 210" style={{ overflow: 'visible' }}>
              <text x="520" y="154" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="124" fill="rgba(0,0,0,0.75)" stroke="rgba(0,0,0,0.75)" strokeWidth="38" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="520" y="140" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="124" fill="#FF2E88" stroke="#FF2E88" strokeWidth="32" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="520" y="140" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="124" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="10" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="520" y="140" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="124" fill="#FFFFFF">{active.text}</text>
            </svg>
          </div>
        );
      }

      // 6. 王道赤金決め型（斜め-3deg 巨大赤グラデ＋白＋金外フチ）＋回転サンバースト
      case 'variety_sunburst': {
        return (
          <div style={{ transform: `scale(${interpolate(pop, [0, 1], [0.68, 1])}) rotate(-3deg)` }}>
            <svg width="1060" height="240" viewBox="0 0 1060 240" style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id="sunRed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF6B57" />
                  <stop offset="50%" stopColor="#E61919" />
                  <stop offset="100%" stopColor="#9E0000" />
                </linearGradient>
              </defs>
              <text x="530" y="178" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="148" fill="#000" stroke="#000" strokeWidth="44" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="530" y="162" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="148" fill="#FFD000" stroke="#FFD000" strokeWidth="34" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="530" y="162" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="148" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="18" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="530" y="162" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="148" fill="url(#sunRed)">{active.text}</text>
            </svg>
          </div>
        );
      }

      // 7. 情報バラエティ帯型（温かみオレンジ座布団＋極太白黒袋文字）＋スピード線
      case 'info_orange_speed': {
        return (
          <div
            style={{
              transform: `translate3d(${slideX}px, 0, 0)`,
              background: 'linear-gradient(90deg, #FF7A00 0%, #FFB800 100%)',
              border: '6px solid #FFFFFF',
              boxShadow: '0 10px 0 rgba(0,0,0,0.68)',
              padding: '16px 46px',
            }}
          >
            <svg width="920" height="132" viewBox="0 0 920 132" style={{ overflow: 'visible', display: 'block' }}>
              <text x="460" y="102" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="102" fill="#1A0E00" stroke="#1A0E00" strokeWidth="22" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="460" y="102" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="102" fill="#FFFFFF">{active.text}</text>
            </svg>
          </div>
        );
      }

      // 8. 緑×黄ポップ2色型（1文字ずつポップ出現＋文字ごとに色・サイズ強弱）
      case 'pop_green_stagger': {
        const chars = Array.from(active.text);
        return (
          <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: 4 }}>
            {chars.map((ch, idx) => {
              const sp = spring({
                frame: Math.max(0, localF - idx * 2),
                fps,
                config: { damping: 12, stiffness: 320, mass: 0.6 },
              });
              const isAccent = idx < 3;
              const sz = isAccent ? 132 : 112;
              return (
                <svg
                  key={idx}
                  width={sz * 1.05}
                  height={170}
                  viewBox={`0 0 ${sz * 1.05} 170`}
                  style={{
                    overflow: 'visible',
                    transform: `scale(${interpolate(sp, [0, 1], [0.4, 1])}) rotate(${idx % 2 === 0 ? -3 : 3}deg)`,
                  }}
                >
                  <text x={sz * 0.52} y="132" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize={sz} fill="#000" stroke="#000" strokeWidth="32" strokeLinejoin="round" paintOrder="stroke fill">{ch}</text>
                  <text x={sz * 0.52} y="122" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize={sz} fill="#0B6E3A" stroke="#0B6E3A" strokeWidth="26" strokeLinejoin="round" paintOrder="stroke fill">{ch}</text>
                  <text x={sz * 0.52} y="122" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize={sz} fill="#FFF" stroke="#FFF" strokeWidth="14" strokeLinejoin="round" paintOrder="stroke fill">{ch}</text>
                  <text x={sz * 0.52} y="122" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize={sz} fill={isAccent ? '#FFE838' : '#FFFFFF'}>{ch}</text>
                </svg>
              );
            })}
          </div>
        );
      }

      // 9. 超特大ツッコミ決め型（画面幅90%級・金黄グラデ＋極太黒3D押し出し影）＋紙吹雪＋集中線
      case 'tsukkomi_confetti': {
        return (
          <div style={{ transform: `scale(${interpolate(pop, [0, 1], [0.62, 1])}) rotate(-2.5deg)` }}>
            <svg width="1060" height="250" viewBox="0 0 1060 250" style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id="tsukGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFF866" />
                  <stop offset="50%" stopColor="#FFB800" />
                  <stop offset="100%" stopColor="#FF5500" />
                </linearGradient>
              </defs>
              <text x="530" y="188" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="158" fill="#000" stroke="#000" strokeWidth="48" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="530" y="168" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="158" fill="#1C3FAA" stroke="#1C3FAA" strokeWidth="36" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="530" y="168" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="158" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="20" strokeLinejoin="round" paintOrder="stroke fill">{active.text}</text>
              <text x="530" y="168" textAnchor="middle" fontFamily={FONT_SANS} fontWeight="900" fontSize="158" fill="url(#tsukGold)">{active.text}</text>
            </svg>
          </div>
        );
      }
    }
  };

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity: exitOp }}>
      {/* Matching TV Variety Effect Overlay per style */}
      {active.style === 'golden_focus' && <FocusLinesOverlay frame={localF} color="#111116" opacity={0.62} />}
      {active.style === 'godtan_sparkle' && <SparkleOverlay frame={localF} color="#FFF57A" />}
      {active.style === 'pop_pink_music' && <SparkleOverlay frame={localF} color="#FF7AC6" />}
      {active.style === 'variety_sunburst' && <SunburstOverlay frame={localF} />}
      {active.style === 'info_orange_speed' && <SpeedLinesOverlay frame={localF} />}
      {active.style === 'tsukkomi_confetti' && (
        <>
          <FocusLinesOverlay frame={localF} color="#FFFFFF" opacity={0.48} />
          <ConfettiOverlay frame={localF} />
        </>
      )}

      {/* Oversized Broadcast Telop anchored cleanly in bottom safe zone */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {renderStyle()}
      </div>
    </AbsoluteFill>
  );
};
