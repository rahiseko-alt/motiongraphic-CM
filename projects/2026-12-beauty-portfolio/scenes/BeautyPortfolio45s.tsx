import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { loadFont as loadNotoSansJP } from '@remotion/google-fonts/NotoSansJP';
import { loadFont as loadMochiyPopOne } from '@remotion/google-fonts/MochiyPopOne';
import { loadFont as loadDelaGothicOne } from '@remotion/google-fonts/DelaGothicOne';

import bgmAudio from '../assets/bgm.wav';
import sfxHit from '../assets/sfx_hit.wav';
import sfxWhoosh from '../assets/sfx_whoosh.wav';
import sfxSparkle from '../assets/sfx_sparkle.wav';

import v01Hook from '../assets/v01_hook.wav';
import v02Live from '../assets/v02_live.wav';
import v03Anime from '../assets/v03_anime.wav';
import v04Clay from '../assets/v04_3d.wav';
import v05Illust from '../assets/v05_illust.wav';
import v06Beauty from '../assets/v06_beauty.wav';
import v07Digest from '../assets/v07_digest.wav';
import v08Cta from '../assets/v08_cta.wav';

import origLiveVid from '../assets/orig_live_creator.mp4';
import origAnimeVid from '../assets/orig_anime_lipsync.mp4';
import origClayVid from '../assets/orig_clay_lipsync.mp4';
import origBeautyImg from '../assets/orig_beauty_serum.jpg';
import illustWorried from '../assets/irasutoya_worried.jpg';
import illustHappy from '../assets/irasutoya_happy.jpg';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';

const notoSansJP = loadNotoSansJP('normal', { weights: ['900'] });
const mochiyPopOne = loadMochiyPopOne();
const delaGothicOne = loadDelaGothicOne();

const VOICE_WINDOWS: Array<[number, number]> = [
  [4, 254],
  [258, 584],
  [594, 906],
  [918, 1242],
  [1254, 1550],
  [1562, 1919],
  [1930, 2298],
  [2310, 2644],
];

type YouTubeStyleKind = 'impact' | 'pop' | 'comical';

const SVG_STYLE_MAP: Record<
  YouTubeStyleKind,
  {
    fontFamily: string;
    gradTop: string;
    gradMid: string;
    gradBot: string;
    outerStroke: string;
    innerStroke: string;
  }
> = {
  impact: {
    fontFamily: notoSansJP.fontFamily,
    gradTop: '#FFE44D',
    gradMid: '#FF911F',
    gradBot: '#FF3B1F',
    outerStroke: '#111114',
    innerStroke: '#FFFFFF',
  },
  pop: {
    fontFamily: mochiyPopOne.fontFamily,
    gradTop: '#FFFFFF',
    gradMid: '#FFD6E5',
    gradBot: '#FF75A8',
    outerStroke: '#2D0E22',
    innerStroke: '#FFFFFF',
  },
  comical: {
    fontFamily: delaGothicOne.fontFamily,
    gradTop: '#B8F6FF',
    gradMid: '#38BDF8',
    gradBot: '#0284C7',
    outerStroke: '#09182D',
    innerStroke: '#FFFFFF',
  },
};

/**
 * Bulletproof SVG Multi-Stroke Gradient YouTube Telop (for creator/variety acts).
 */
const YouTubeTelop: React.FC<{
  lines: string[];
  kind: YouTubeStyleKind;
  fontSize?: number;
  bottom?: number;
  localFrame: number;
  mode?: 'pop' | 'hard' | 'wipe';
}> = ({ lines, kind, fontSize = 72, bottom = 430, localFrame, mode = 'pop' }) => {
  const { fps } = useVideoConfig();
  const cfg = SVG_STYLE_MAP[kind];
  const gradId = `ytgrad-${kind}-${fontSize}`;

  let scale = 1;
  let clip = 'inset(0 0 0 0)';
  if (mode === 'pop') {
    const p = spring({ frame: localFrame, fps, config: SPRING_PRESETS.pop });
    scale = interpolate(p, [0, 1], [0.78, 1]);
  } else if (mode === 'wipe') {
    const w = interpolate(localFrame, [0, 10], [100, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    clip = `inset(0 ${w}% 0 0)`;
  }

  const lineH = Math.round(fontSize * 1.32);
  const svgH = lines.length * lineH + 44;
  const outerW = Math.max(10, Math.round(fontSize * 0.22));
  const innerW = Math.max(4, Math.round(fontSize * 0.08));

  return (
    <div
      style={{
        position: 'absolute',
        left: 30,
        right: 30,
        bottom,
        display: 'flex',
        justifyContent: 'center',
        transform: `scale(${scale})`,
        clipPath: clip,
        pointerEvents: 'none',
      }}
    >
      <svg width={1020} height={svgH} viewBox={`0 0 1020 ${svgH}`} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={cfg.gradTop} />
            <stop offset="55%" stopColor={cfg.gradMid} />
            <stop offset="100%" stopColor={cfg.gradBot} />
          </linearGradient>
        </defs>
        {lines.map((line, i) => {
          const y = 24 + fontSize * 0.88 + i * lineH;
          const commonProps = {
            x: 510,
            y,
            textAnchor: 'middle' as const,
            fontFamily: cfg.fontFamily,
            fontSize,
            fontWeight: 900,
            letterSpacing: '0.02em',
          };
          return (
            <g key={i}>
              <text
                {...commonProps}
                dy={6}
                fill="rgba(0,0,0,0.55)"
                stroke="rgba(0,0,0,0.55)"
                strokeWidth={outerW}
                strokeLinejoin="round"
              >
                {line}
              </text>
              <text
                {...commonProps}
                fill={cfg.outerStroke}
                stroke={cfg.outerStroke}
                strokeWidth={outerW}
                strokeLinejoin="round"
              >
                {line}
              </text>
              <text
                {...commonProps}
                fill={cfg.innerStroke}
                stroke={cfg.innerStroke}
                strokeWidth={innerW}
                strokeLinejoin="round"
              >
                {line}
              </text>
              <text {...commonProps} fill={`url(#${gradId})`}>
                {line}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Refined Editorial Beauty Typography (zero heavy variety-show black outlines!)
 */
const LuxuryBeautyType: React.FC<{
  lines: string[];
  fontSize?: number;
  bottom?: number;
  localFrame: number;
}> = ({ lines, fontSize = 62, bottom = 440, localFrame }) => {
  const { fps } = useVideoConfig();
  const reveal = spring({ frame: localFrame, fps, config: SPRING_PRESETS.smooth });
  const tracking = interpolate(reveal, [0, 1], [0.16, 0.06]);

  return (
    <div
      style={{
        position: 'absolute',
        left: 72,
        right: 72,
        bottom,
        textAlign: 'center',
        fontFamily: notoSansJP.fontFamily,
        fontSize,
        fontWeight: 900,
        lineHeight: 1.3,
        letterSpacing: `${tracking}em`,
        color: '#FFFDF8',
        textShadow: '0 6px 26px rgba(18,12,8,0.82), 0 2px 6px rgba(18,12,8,0.9)',
        opacity: interpolate(reveal, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
        pointerEvents: 'none',
      }}
    >
      {lines.map((l, i) => (
        <div key={i}>{l}</div>
      ))}
    </div>
  );
};

const BottomScrim: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        'linear-gradient(180deg, rgba(12,10,14,0) 52%, rgba(12,10,14,0.48) 78%, rgba(12,10,14,0.80) 100%)',
      pointerEvents: 'none',
    }}
  />
);

/**
 * 60fps Drifting Caustic Bokeh Orbs for Luxury Beauty & Atmospheric Depth
 */
const GoldenBokehLayer: React.FC<{ localFrame: number }> = ({ localFrame }) => (
  <svg
    width={1080}
    height={1920}
    style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
  >
    {Array.from({ length: 14 }).map((_, i) => {
      const bx = (i * 193 + 90) % 1080;
      const by = (i * 277 + 160) % 1920;
      const y = (by - localFrame * (0.9 + (i % 4) * 0.4) + 3840) % 1920;
      const x = bx + Math.sin(localFrame * 0.03 + i) * 24;
      const r = 14 + (i % 4) * 14;
      const op = 0.14 + (i % 3) * 0.08;
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill="#FFE8B5"
          opacity={op}
        />
      );
    })}
  </svg>
);

/**
 * Studio Diagonal Accent Wipe Edge (clean 16px warm coral/gold leading edge over clip)
 */
const DiagonalWipeAccent: React.FC<{ localFrame: number; dur?: number; color?: string }> = ({
  localFrame,
  dur = 16,
  color = '#FF5A36',
}) => {
  if (localFrame < 0 || localFrame > dur + 2) return null;
  const t = interpolate(localFrame, [0, dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });
  const x1 = interpolate(t, [0, 1], [0, 135]);
  const x2 = x1 - 35;
  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <line x1={x1} y1={0} x2={x2} y2={100} stroke={color} strokeWidth={2.2} />
    </svg>
  );
};

const StudioFrameHUD: React.FC<{ frame: number; lightBg?: boolean }> = ({
  frame,
  lightBg = false,
}) => {
  const progressPct = (frame / 2700) * 100;
  const bracketColor = lightBg ? 'rgba(42,30,27,0.42)' : 'rgba(255,247,238,0.42)';
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 5,
          width: `${progressPct}%`,
          backgroundColor: '#FF5A36',
        }}
      />
      {[
        { top: 76, left: 42, borderTop: `4px solid ${bracketColor}`, borderLeft: `4px solid ${bracketColor}` },
        { top: 76, right: 42, borderTop: `4px solid ${bracketColor}`, borderRight: `4px solid ${bracketColor}` },
        { bottom: 390, left: 42, borderBottom: `4px solid ${bracketColor}`, borderLeft: `4px solid ${bracketColor}` },
        { bottom: 390, right: 42, borderBottom: `4px solid ${bracketColor}`, borderRight: `4px solid ${bracketColor}` },
      ].map((st, idx) => (
        <div key={idx} style={{ position: 'absolute', width: 32, height: 32, ...st }} />
      ))}
    </AbsoluteFill>
  );
};

export const BeautyPortfolio45s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth 6-frame ramped BGM ducking (zero volume-pumping)
  const bgmVolume = (f: number): number => {
    let duck = 0;
    for (const [s, e] of VOICE_WINDOWS) {
      if (f >= s - 6 && f <= e + 6) {
        const dIn = interpolate(f, [s - 6, s], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const dOut = interpolate(f, [e, e + 6], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        duck = Math.max(duck, Math.min(dIn, dOut));
      }
    }
    const tail = interpolate(f, [2655, 2700], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return interpolate(duck, [0, 1], [0.60, 0.19]) * tail;
  };

  const zoom = (f0: number, f1: number, z0: number, z1: number) =>
    interpolate(frame, [f0, f1], [z0, z1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    });

  const diagWipe = (f0: number, dur = 16) => {
    const t = interpolate(frame, [f0, f0 + dur], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    });
    const x1 = interpolate(t, [0, 1], [0, 135]);
    const x2 = Math.max(0, x1 - 35);
    return `polygon(0 0, ${x1}% 0, ${x2}% 100%, 0 100%)`;
  };

  const irisWipe = (f0: number, dur = 18) => {
    const r = interpolate(frame, [f0, f0 + dur], [0, 130], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    });
    return `circle(${r}% at 50% 45%)`;
  };

  const splitPct = interpolate(frame, [2024, 2088], [82, 18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // 60fps smooth pulse on Hook impact
  const hookFlash = interpolate(frame, [54, 68], [0.42, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Act 5 Illustration pose-to-pose spring choreography (zero choppy sine wobble)
  const illustF = frame - 1248;
  const illustIn = spring({ frame: Math.max(0, illustF), fps, config: SPRING_PRESETS.snappy });
  const illustDip = interpolate(frame, [1358, 1372], [1, 0.88], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });
  const illustPop = spring({ frame: Math.max(0, frame - 1372), fps, config: SPRING_PRESETS.pop });
  const curveT = interpolate(frame, [1372, 1428], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const isLightScene = frame >= 1248 && frame < 1556;

  return (
    <AbsoluteFill style={{ backgroundColor: '#121014', overflow: 'hidden' }}>
      <Audio src={bgmAudio} volume={bgmVolume} />

      <Sequence from={4} durationInFrames={252}><Audio src={v01Hook} /></Sequence>
      <Sequence from={258} durationInFrames={330}><Audio src={v02Live} /></Sequence>
      <Sequence from={594} durationInFrames={316}><Audio src={v03Anime} /></Sequence>
      <Sequence from={918} durationInFrames={326}><Audio src={v04Clay} /></Sequence>
      <Sequence from={1254} durationInFrames={298}><Audio src={v05Illust} /></Sequence>
      <Sequence from={1562} durationInFrames={360}><Audio src={v06Beauty} /></Sequence>
      <Sequence from={1930} durationInFrames={370}><Audio src={v07Digest} /></Sequence>
      <Sequence from={2310} durationInFrames={340}><Audio src={v08Cta} /></Sequence>

      <Sequence from={0} durationInFrames={20}><Audio src={sfxHit} volume={0.78} /></Sequence>
      {[54, 255, 588, 912, 1248, 1556, 1924, 2112].map((f) => (
        <Sequence key={f} from={f} durationInFrames={20}><Audio src={sfxWhoosh} volume={0.62} /></Sequence>
      ))}
      {[1372, 1600, 2310].map((f) => (
        <Sequence key={f} from={f} durationInFrames={36}><Audio src={sfxSparkle} volume={0.58} /></Sequence>
      ))}

      {/* =====================================================================
          ACT 1 — 冒頭2秒フック (f 0..255 = 4.25s)
          Kinetic SVG Typography right from Frame 0 across 3-world visual flex!
         ===================================================================== */}
      <Sequence from={0} durationInFrames={27}>
        <AbsoluteFill>
          <Img
            src={origBeautyImg}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom(0, 27, 1.22, 1.06)})` }}
          />
          <BottomScrim />
          <YouTubeTelop lines={['ちょっと待って！']} kind="impact" fontSize={88} localFrame={frame} bottom={440} mode="hard" />
        </AbsoluteFill>
      </Sequence>
      <Sequence from={27} durationInFrames={14}>
        <AbsoluteFill>
          <OffthreadVideo src={origAnimeVid} startFrom={20} muted style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.16)' }} />
          <BottomScrim />
          <YouTubeTelop lines={['ちょっと待って！']} kind="impact" fontSize={88} localFrame={frame} bottom={440} mode="hard" />
        </AbsoluteFill>
      </Sequence>
      <Sequence from={41} durationInFrames={13}>
        <AbsoluteFill>
          <OffthreadVideo src={origClayVid} startFrom={20} muted style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.16)' }} />
          <BottomScrim />
          <YouTubeTelop lines={['ちょっと待って！']} kind="impact" fontSize={88} localFrame={frame} bottom={440} mode="hard" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={54} durationInFrames={201}>
        <AbsoluteFill>
          <OffthreadVideo
            src={origLiveVid}
            startFrom={30}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${zoom(54, 255, 1.18, 1.04)})`,
            }}
          />
          {hookFlash > 0.01 && (
            <AbsoluteFill style={{ backgroundColor: '#FFF7EE', opacity: hookFlash, pointerEvents: 'none' }} />
          )}
          <BottomScrim />
          <YouTubeTelop
            lines={['その動画、まだ', '自分で編集してるの？']}
            kind="impact"
            fontSize={74}
            localFrame={frame - 54}
            bottom={430}
          />
        </AbsoluteFill>
      </Sequence>

      {/* =====================================================================
          ACT 2 — 実写風リップシンク (2 sub-cuts < 3s each! f 255..410 & f 410..588)
         ===================================================================== */}
      <Sequence from={255} durationInFrames={155}>
        <AbsoluteFill style={{ clipPath: diagWipe(255, 16) }}>
          <OffthreadVideo
            src={origLiveVid}
            startFrom={120}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom(255, 410, 1.03, 1.10)})` }}
          />
          <DiagonalWipeAccent localFrame={frame - 255} />
          <BottomScrim />
          <YouTubeTelop lines={['冒頭2秒の掴みから', 'YouTube風テロップまで']} kind="pop" fontSize={70} localFrame={frame - 262} bottom={430} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={410} durationInFrames={178}>
        <AbsoluteFill>
          <OffthreadVideo
            src={origLiveVid}
            startFrom={220}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 22%',
              transform: `scale(${zoom(410, 588, 1.24, 1.15)})`,
              filter: 'contrast(1.06) saturate(1.10)',
            }}
          />
          <BottomScrim />
          <YouTubeTelop lines={['全部お任せください！']} kind="impact" fontSize={78} localFrame={frame - 410} bottom={440} />
        </AbsoluteFill>
      </Sequence>

      {/* =====================================================================
          ACT 3 — アニメ風リップシンク + PiP + 2 sub-cuts (f 588..750 & f 750..912)
         ===================================================================== */}
      <Sequence from={588} durationInFrames={162}>
        <AbsoluteFill style={{ clipPath: irisWipe(588, 18) }}>
          <OffthreadVideo src={origAnimeVid} startFrom={0} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div
            style={{
              position: 'absolute',
              top: 140,
              right: 52,
              width: 260,
              height: 260,
              borderRadius: '50%',
              border: '7px solid #FFFFFF',
              boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45)',
              overflow: 'hidden',
              transform: `scale(${spring({ frame: Math.max(0, frame - 606), fps, config: SPRING_PRESETS.pop })})`,
            }}
          >
            <OffthreadVideo
              src={origLiveVid}
              startFrom={60}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%' }}
            />
          </div>
          <BottomScrim />
          <YouTubeTelop lines={['実写だけじゃなく', 'アニメ風キャラも']} kind="comical" fontSize={72} localFrame={frame - 596} bottom={430} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={750} durationInFrames={162}>
        <AbsoluteFill>
          <OffthreadVideo
            src={origAnimeVid}
            startFrom={162}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 28%',
              transform: `scale(${zoom(750, 912, 1.18, 1.08)})`,
            }}
          />
          <BottomScrim />
          <YouTubeTelop lines={['同じ声で自然に喋る！']} kind="pop" fontSize={74} localFrame={frame - 750} bottom={440} mode="wipe" />
        </AbsoluteFill>
      </Sequence>

      {/* =====================================================================
          ACT 4 — 3Dクレイ風リップシンク (2 sub-cuts: f 912..1080 & f 1080..1248)
         ===================================================================== */}
      <Sequence from={912} durationInFrames={168}>
        <AbsoluteFill style={{ clipPath: diagWipe(912, 16) }}>
          <OffthreadVideo src={origClayVid} startFrom={0} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <DiagonalWipeAccent localFrame={frame - 912} color="#34D399" />
          <BottomScrim />
          <YouTubeTelop lines={['立体的な3Dクレイも']} kind="pop" fontSize={76} localFrame={frame - 920} bottom={440} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={1080} durationInFrames={168}>
        <AbsoluteFill>
          <OffthreadVideo
            src={origClayVid}
            startFrom={168}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 34%',
              transform: `scale(${zoom(1080, 1248, 1.18, 1.08)})`,
            }}
          />
          <BottomScrim />
          <YouTubeTelop lines={['ワイプ切替も思いのまま']} kind="impact" fontSize={74} localFrame={frame - 1080} bottom={440} mode="wipe" />
        </AbsoluteFill>
      </Sequence>

      {/* =====================================================================
          ACT 5 — イラストを動かすカット (Studio Pose-to-Pose Choreography! f 1248..1556)
          Zero sine-wave wobble: anticipation dip -> spring pop morph + orbital milestone rings
          + gradient-filled Bezier curve with glowing pulse tip!
         ===================================================================== */}
      <Sequence from={1248} durationInFrames={308}>
        <AbsoluteFill style={{ backgroundColor: '#FFF5E8' }}>
          {/* Subtle architectural dot grid */}
          <AbsoluteFill
            style={{
              backgroundImage: 'radial-gradient(rgba(42,30,27,0.12) 2px, transparent 2px)',
              backgroundSize: '48px 48px',
            }}
          />

          {/* Orbiting 60fps milestone rings behind illustration */}
          <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <g transform={`translate(540, 580) rotate(${illustF * 0.45})`}>
              <circle
                r={460}
                fill="none"
                stroke={frame >= 1372 ? 'rgba(255,90,54,0.28)' : 'rgba(42,30,27,0.14)'}
                strokeWidth={4}
                strokeDasharray="24 20"
              />
            </g>
          </svg>

          {/* Pose-to-Pose Spring Illustration Stage */}
          <div style={{ position: 'absolute', top: 170, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
            {frame < 1372 ? (
              <div
                style={{
                  width: 820,
                  height: 820,
                  border: '10px solid #2A1E1B',
                  boxShadow: '0 24px 64px rgba(42,30,27,0.16)',
                  overflow: 'hidden',
                  transform: `scale(${illustIn * illustDip})`,
                }}
              >
                <Img src={illustWorried} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ) : (
              <div
                style={{
                  width: 840,
                  height: 840,
                  border: '10px solid #FF5A36',
                  boxShadow: '0 28px 72px rgba(255,90,54,0.26)',
                  overflow: 'hidden',
                  transform: `scale(${interpolate(illustPop, [0, 1], [0.82, 1])})`,
                }}
              >
                <Img src={illustHappy} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            )}
          </div>

          {/* Multi-layered Kinetic Bezier Graph + Glowing Pulse Tip */}
          {frame >= 1372 && (
            <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <defs>
                <linearGradient id="curveArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF5A36" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#FF5A36" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Soft area fill fading in */}
              <path
                d="M 160 1260 C 340 1260, 480 1120, 620 1140 C 740 1156, 820 1070, 910 1050 L 910 1320 L 160 1320 Z"
                fill="url(#curveArea)"
                opacity={curveT}
              />
              {/* Crisp curved Bezier stroke */}
              <path
                d="M 160 1260 C 340 1260, 480 1120, 620 1140 C 740 1156, 820 1070, 910 1050"
                fill="none"
                stroke="#FF3B1F"
                strokeWidth={12}
                strokeLinecap="round"
                strokeDasharray={920}
                strokeDashoffset={920 * (1 - curveT)}
              />
              {/* Glowing milestone tip node */}
              {curveT > 0.92 && (
                <>
                  <circle cx={910} cy={1050} r={28} fill="rgba(255,59,31,0.25)" />
                  <circle cx={910} cy={1050} r={14} fill="#FF3B1F" stroke="#FFFFFF" strokeWidth={4} />
                </>
              )}
            </svg>
          )}

          {frame < 1372 ? (
            <YouTubeTelop lines={['止まっているイラストも']} kind="comical" fontSize={72} localFrame={frame - 1254} bottom={430} />
          ) : (
            <YouTubeTelop lines={['動かして分かりやすく！']} kind="impact" fontSize={74} localFrame={frame - 1372} bottom={430} />
          )}
        </AbsoluteFill>
      </Sequence>

      {/* =====================================================================
          ACT 6 — 美容系・高級商品CM (f 1556..1924)
          Pure Editorial Luxury Craft: NO heavy variety strokes, leader-line callouts,
          caustic golden bokeh, zero dropper-cap collision!
         ===================================================================== */}
      <Sequence from={1556} durationInFrames={184}>
        <AbsoluteFill style={{ backgroundColor: '#1B1410' }}>
          <Img
            src={origBeautyImg}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${zoom(1556, 1740, 1.02, 1.14)}) translateY(${interpolate(frame, [1556, 1740], [0, -20], { extrapolateRight: 'clamp' })}px)`,
            }}
          />
          <GoldenBokehLayer localFrame={frame - 1556} />
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, rgba(24,16,10,0.78) 0%, rgba(24,16,10,0.22) 28%, rgba(24,16,10,0) 48%, rgba(24,16,10,0.72) 100%)',
              pointerEvents: 'none',
            }}
          />
          {/* Golden light sheen sweep */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(115deg, rgba(255,235,190,0) 38%, rgba(255,244,214,0.36) 50%, rgba(255,235,190,0) 62%)',
              transform: `translateX(${interpolate(frame, [1585, 1695], [-1100, 1100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 105,
              left: 72,
              right: 72,
              textAlign: 'center',
              fontFamily: notoSansJP.fontFamily,
              color: '#FFFDF8',
              textShadow: '0 4px 18px rgba(20,12,6,0.8)',
              opacity: interpolate(frame, [1566, 1586], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: '0.18em', color: '#FDE6B8' }}>
              ボタニカル導入美容液
            </div>
            <div style={{ fontSize: 60, fontWeight: 900, marginTop: 6, letterSpacing: '0.04em' }}>
              ツヤと潤い、一滴で
            </div>
          </div>
          <LuxuryBeautyType lines={['女性に人気の美容系も']} fontSize={62} localFrame={frame - 1564} bottom={440} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={1740} durationInFrames={184}>
        <AbsoluteFill style={{ backgroundColor: '#1B1410' }}>
          <Img
            src={origBeautyImg}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 72%',
              transform: `scale(${zoom(1740, 1924, 1.38, 1.54)})`,
              filter: 'contrast(1.08) saturate(1.14)',
            }}
          />
          <GoldenBokehLayer localFrame={frame - 1740} />
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, rgba(20,14,10,0.84) 0%, rgba(20,14,10,0.34) 24%, rgba(20,14,10,0) 44%, rgba(20,14,10,0.78) 100%)',
              pointerEvents: 'none',
            }}
          />
          {/* Animated SVG Editorial Leader-Line pointing cleanly to the amber serum */}
          <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <path
              d="M 540 315 L 540 430 L 680 540"
              fill="none"
              stroke="#FDE6B8"
              strokeWidth={3}
              strokeDasharray={360}
              strokeDashoffset={interpolate(frame, [1750, 1785], [360, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
            />
            {frame >= 1782 && <circle cx={680} cy={540} r={9} fill="#FDE6B8" />}
          </svg>
          <div
            style={{
              position: 'absolute',
              top: 105,
              left: 72,
              right: 72,
              textAlign: 'center',
              fontFamily: notoSansJP.fontFamily,
              color: '#FFFDF8',
              textShadow: '0 4px 18px rgba(20,12,6,0.85)',
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: '0.16em', color: '#FDE6B8' }}>
              天然由来成分 98%
            </div>
            <div style={{ fontSize: 56, fontWeight: 900, marginTop: 8 }}>
              角質層まで濃密浸透
            </div>
          </div>
          <LuxuryBeautyType lines={['画像1枚から高級商品CMに']} fontSize={60} localFrame={frame - 1740} bottom={440} />
        </AbsoluteFill>
      </Sequence>

      {/* =====================================================================
          ACT 7 — テンポ重視・できること高速ダイジェスト (f 1924..2304)
         ===================================================================== */}
      <Sequence from={1924} durationInFrames={46}>
        <AbsoluteFill>
          <OffthreadVideo src={origLiveVid} startFrom={180} muted style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.16)' }} />
          <BottomScrim />
          <YouTubeTelop lines={['テンポの良いカット割り']} kind="impact" fontSize={72} localFrame={frame - 1924} bottom={440} mode="hard" />
        </AbsoluteFill>
      </Sequence>
      <Sequence from={1970} durationInFrames={46}>
        <AbsoluteFill>
          <OffthreadVideo src={origAnimeVid} startFrom={80} muted style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.18)' }} />
          <BottomScrim />
          <YouTubeTelop lines={['テンポの良いカット割り']} kind="impact" fontSize={72} localFrame={frame - 1970} bottom={440} mode="hard" />
        </AbsoluteFill>
      </Sequence>

      {/* Split-Screen Color Grading Before / After with Dark Top Comparison Scrim & Handle */}
      <Sequence from={2016} durationInFrames={96}>
        <AbsoluteFill>
          <Img
            src={origBeautyImg}
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.28) contrast(0.86) brightness(0.86)' }}
          />
          <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${splitPct}%)` }}>
            <Img
              src={origBeautyImg}
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(1.28) contrast(1.12) brightness(1.06)' }}
            />
          </AbsoluteFill>
          {/* Top dark scrim so both labels are 100% crisp over bright bokeh */}
          <AbsoluteFill
            style={{
              background: 'linear-gradient(180deg, rgba(14,12,16,0.72) 0%, rgba(14,12,16,0) 24%)',
              pointerEvents: 'none',
            }}
          />
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${splitPct}%`, width: 6, backgroundColor: '#FFFFFF' }}>
            <div
              style={{
                position: 'absolute',
                top: 900,
                left: -25,
                width: 56,
                height: 56,
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#151218',
                fontSize: 28,
                fontWeight: 900,
                boxShadow: '0 6px 20px rgba(0,0,0,0.45)',
              }}
            >
              ↔
            </div>
          </div>
          <div style={{ position: 'absolute', top: 140, left: 68, fontFamily: notoSansJP.fontFamily, fontSize: 36, fontWeight: 900, color: '#E2E8F0' }}>
            調整前
          </div>
          <div style={{ position: 'absolute', top: 140, right: 68, fontFamily: notoSansJP.fontFamily, fontSize: 36, fontWeight: 900, color: '#FDE6B8' }}>
            色味補正後
          </div>
          <BottomScrim />
          <YouTubeTelop lines={['色味・ツヤ感も自在に調整']} kind="impact" fontSize={70} localFrame={frame - 2016} bottom={440} mode="hard" />
        </AbsoluteFill>
      </Sequence>

      {/* Staggered Beat-Synced 3-World Slide-In Showcase */}
      <Sequence from={2112} durationInFrames={192}>
        <AbsoluteFill style={{ backgroundColor: '#0E0D12' }}>
          {[
            { src: origLiveVid, top: 0, startFrom: 220, dir: -1, delay: 0 },
            { src: origAnimeVid, top: 643, startFrom: 140, dir: 1, delay: 8 },
            { src: origClayVid, top: 1286, startFrom: 140, dir: -1, delay: 16 },
          ].map((b, idx) => {
            const slide = interpolate(frame - 2112 - b.delay, [0, 14], [b.dir * 1080, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.exp),
            });
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  top: b.top,
                  left: 0,
                  width: 1080,
                  height: 634,
                  overflow: 'hidden',
                  transform: `translateX(${slide}px)`,
                }}
              >
                <OffthreadVideo
                  src={b.src}
                  startFrom={b.startFrom}
                  muted
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 28%', transform: `scale(${zoom(2112, 2304, 1.02, 1.12)})` }}
                />
              </div>
            );
          })}
          <BottomScrim />
          <YouTubeTelop lines={['音ハメまで離脱させない！']} kind="impact" fontSize={72} localFrame={frame - 2124} bottom={430} />
        </AbsoluteFill>
      </Sequence>

      {/* =====================================================================
          ACT 8 — 締め・CTA (Editorial Studio End Card — Zero Empty Void! f 2304..2700)
         ===================================================================== */}
      <Sequence from={2304} durationInFrames={396}>
        <AbsoluteFill
          style={{
            backgroundColor: '#151218',
            alignItems: 'center',
            opacity: interpolate(frame, [2660, 2700], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}
        >
          {/* Low-opacity warm beauty ambient layer so canvas is rich, never empty */}
          <Img
            src={origBeautyImg}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.14 }}
          />
          <AbsoluteFill
            style={{
              background: 'radial-gradient(circle at 50% 35%, rgba(255,107,74,0.14) 0%, rgba(21,18,24,0.92) 70%)',
              pointerEvents: 'none',
            }}
          />

          {/* Eased Orbital Kinetic Rings */}
          <svg width={1080} height={1000} style={{ position: 'absolute', top: 60, left: 0, pointerEvents: 'none' }}>
            <g transform={`translate(540, 440) rotate(${(frame - 2304) * 0.45})`}>
              <circle r={300} fill="none" stroke="rgba(255, 107, 74, 0.48)" strokeWidth={4} strokeDasharray="24 18" />
              <circle r={345} fill="none" stroke="rgba(253, 230, 184, 0.36)" strokeWidth={3} />
            </g>
          </svg>

          {/* 520px Creator Portrait */}
          <div
            style={{
              position: 'absolute',
              top: 240,
              width: 520,
              height: 520,
              borderRadius: '50%',
              border: '10px solid #FF6B4A',
              boxShadow: '0 24px 70px rgba(255,107,74,0.34)',
              overflow: 'hidden',
              transform: `scale(${spring({ frame: Math.max(0, frame - 2308), fps, config: SPRING_PRESETS.pop })})`,
            }}
          >
            <OffthreadVideo
              src={origLiveVid}
              startFrom={240}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%' }}
            />
          </div>

          {/* Crisp Editorial CTA Lockup Hierarchy */}
          <div
            style={{
              position: 'absolute',
              top: 840,
              left: 72,
              right: 72,
              textAlign: 'center',
              fontFamily: notoSansJP.fontFamily,
              color: '#FFFDF8',
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 700, color: '#FDE6B8', letterSpacing: '0.08em' }}>
              美容PR ・ 縦型CM ・ アニメ連動まで
            </div>
            <div style={{ fontSize: 66, fontWeight: 900, lineHeight: 1.28, marginTop: 22 }}>
              あなたの発信を、
              <br />
              もっと伝わる動画へ
            </div>
            <div style={{ fontSize: 34, fontWeight: 800, color: '#E2E8F0', marginTop: 34, letterSpacing: '0.06em' }}>
              最短3日納品 ・ 初回テスト制作OK
            </div>
            <div
              style={{
                display: 'inline-block',
                marginTop: 42,
                paddingBottom: 14,
                borderBottom: '6px solid #FF5A36',
                fontSize: 44,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
              }}
            >
              プロフのリンクから制作相談 →
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      <StudioFrameHUD frame={frame} lightBg={isLightScene} />
    </AbsoluteFill>
  );
};
