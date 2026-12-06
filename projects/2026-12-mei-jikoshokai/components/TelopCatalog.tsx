import React from 'react';
import { interpolate, random, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadNotoSansJP } from '@remotion/google-fonts/NotoSansJP';
import { loadFont as loadMochiyPopOne } from '@remotion/google-fonts/MochiyPopOne';
import { loadFont as loadDelaGothicOne } from '@remotion/google-fonts/DelaGothicOne';
import { loadFont as loadZenKakuGothicNew } from '@remotion/google-fonts/ZenKakuGothicNew';
import { loadFont as loadRocknRollOne } from '@remotion/google-fonts/RocknRollOne';
import { loadFont as loadReggaeOne } from '@remotion/google-fonts/ReggaeOne';
import { loadFont as loadPottaOne } from '@remotion/google-fonts/PottaOne';
import { loadFont as loadZenAntique } from '@remotion/google-fonts/ZenAntique';

const notoSansJP = loadNotoSansJP('normal', { weights: ['900'] });
const mochiyPopOne = loadMochiyPopOne();
const delaGothicOne = loadDelaGothicOne();
const zenKakuGothicNew = loadZenKakuGothicNew('normal', { weights: ['900'] });
const rocknRollOne = loadRocknRollOne();
const reggaeOne = loadReggaeOne();
const pottaOne = loadPottaOne();
const zenAntique = loadZenAntique();

type Seg = { t: string; scale?: number; fill?: string };
type StrokeLayer = { w: number; color: string; dx?: number; dy?: number; blur?: number };
type Entrance = 'pop' | 'drop' | 'swing' | 'blur' | 'stamp' | 'slam' | 'shake' | 'glitch';

export interface TelopStyle {
  id: string;
  label: string;
  fontFamily: string;
  weight: number;
  segs: Seg[];
  fill: string;
  /** Outermost first. Widths are em fractions (scaled by fontSize). */
  strokes: StrokeLayer[];
  textShadow?: string;
  rotate?: number;
  grunge?: boolean;
  entrance: Entrance;
}

export const TELOP_STYLES: TelopStyle[] = [
  {
    id: '01',
    label: 'インパクト',
    fontFamily: notoSansJP.fontFamily,
    weight: 900,
    segs: [
      { t: '丸ごと' },
      { t: 'お任せ', scale: 1.28, fill: 'linear-gradient(180deg,#FF5A4E 0%,#E60012 60%,#B5000E 100%)' },
    ],
    fill: 'linear-gradient(180deg,#FFD23F 0%,#FF8A1F 55%,#FF4E1A 100%)',
    strokes: [
      { w: 0.34, color: '#111111', dy: 0.06 },
      { w: 0.3, color: '#111111' },
      { w: 0.16, color: '#FFFFFF' },
    ],
    entrance: 'pop',
  },
  {
    id: '02',
    label: 'ポップ',
    fontFamily: mochiyPopOne.fontFamily,
    weight: 400,
    segs: [{ t: '気軽に相談' }],
    fill: 'linear-gradient(180deg,#FFFFFF 0%,#E6DCFF 45%,#9DB4FF 100%)',
    strokes: [
      { w: 0.3, color: 'rgba(60,30,140,0.35)', dy: 0.08, blur: 0.06 },
      { w: 0.26, color: '#FFFFFF' },
      { w: 0.13, color: '#6A3FD8' },
    ],
    entrance: 'drop',
  },
  {
    id: '03',
    label: 'コミカル',
    fontFamily: delaGothicOne.fontFamily,
    weight: 400,
    segs: [{ t: 'バズる編集' }],
    fill: 'linear-gradient(180deg,#9AF0FF 0%,#38C6FF 50%,#1690E8 100%)',
    strokes: [
      { w: 0.36, color: '#111111', dx: 0.04, dy: 0.06 },
      { w: 0.3, color: '#FFFFFF' },
      { w: 0.13, color: '#111111' },
    ],
    rotate: -4,
    entrance: 'swing',
  },
  {
    id: '04',
    label: 'シンプル',
    fontFamily: zenKakuGothicNew.fontFamily,
    weight: 900,
    segs: [{ t: '丁寧に制作' }],
    fill: 'linear-gradient(180deg,#FFFFFF 0%,#F2F2F2 100%)',
    strokes: [{ w: 0.12, color: 'rgba(0,0,0,0.55)', dy: 0.06, blur: 0.08 }],
    textShadow: '0 0.04em 0 #A8A8A8',
    entrance: 'blur',
  },
  {
    id: '05',
    label: '重厚・強調',
    fontFamily: rocknRollOne.fontFamily,
    weight: 400,
    segs: [{ t: '高品質！' }],
    fill: 'linear-gradient(180deg,#FFF66B 0%,#FFC400 45%,#FF8A00 100%)',
    strokes: [
      { w: 0.26, color: '#4A2100', dx: 0.04, dy: 0.06 },
      { w: 0.22, color: '#5C2A00' },
      { w: 0.08, color: '#FFF3C4' },
    ],
    entrance: 'stamp',
  },
  {
    id: '06',
    label: 'キャッチー',
    fontFamily: reggaeOne.fontFamily,
    weight: 400,
    segs: [{ t: '魅せる演出' }],
    fill: 'linear-gradient(180deg,#FFFFFF 0%,#FFE1F1 50%,#FF9ACF 100%)',
    strokes: [
      { w: 0.3, color: '#2B0A2E', dx: 0.05, dy: 0.07 },
      { w: 0.26, color: '#2B0A2E' },
      { w: 0.16, color: '#E6007E' },
    ],
    entrance: 'slam',
  },
  {
    id: '07',
    label: '注目・煽り',
    fontFamily: pottaOne.fontFamily,
    weight: 400,
    segs: [{ t: '差', scale: 1.25 }, { t: 'がつく', scale: 0.72 }, { t: '技', scale: 1.25 }],
    fill: 'linear-gradient(180deg,#FF5B5B 0%,#E01010 55%,#9E0000 100%)',
    strokes: [
      { w: 0.3, color: '#5A0000', dy: 0.06 },
      { w: 0.26, color: '#5A0000' },
      { w: 0.14, color: '#FFFFFF' },
    ],
    entrance: 'shake',
  },
  {
    id: '08',
    label: 'シリアス',
    fontFamily: zenAntique.fontFamily,
    weight: 400,
    segs: [{ t: '唯一無二' }],
    fill: 'linear-gradient(180deg,#C9A6FF 0%,#7A3CF0 50%,#2A0870 100%)',
    strokes: [
      { w: 0.26, color: '#0B0420' },
      { w: 0.14, color: '#FFFFFF' },
    ],
    grunge: true,
    entrance: 'glitch',
  },
];

const clipText = (fill: string): React.CSSProperties =>
  fill.includes('gradient')
    ? { backgroundImage: fill, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }
    : { color: fill };

const Segs: React.FC<{ segs: Seg[]; render?: (s: Seg) => React.CSSProperties }> = ({ segs, render }) => (
  <>
    {segs.map((s, i) => (
      <span key={i} style={{ fontSize: `${s.scale ?? 1}em`, ...(render ? render(s) : {}) }}>
        {s.t}
      </span>
    ))}
  </>
);

/** Static layered telop (stroke layers stacked under a gradient fill + optional left-to-right light reflection). */
export const StyledTelop: React.FC<{ style: TelopStyle; fontSize: number; sheenProgress?: number }> = ({
  style,
  fontSize,
  sheenProgress,
}) => {
  const base: React.CSSProperties = {
    display: 'block',
    whiteSpace: 'nowrap',
    lineHeight: 1.15,
  };
  // sheenProgress in [0, 1] sweeps the bright highlight from left (-30%) to right (130%)
  const showSheen = sheenProgress !== undefined && sheenProgress > 0 && sheenProgress < 1;
  const sheenBgPos = showSheen ? `${130 - sheenProgress * 160}% 0` : '130% 0';

  return (
    <div
      className="relative inline-block select-none"
      style={{
        fontFamily: style.fontFamily,
        fontWeight: style.weight,
        fontSize,
        letterSpacing: '0.01em',
        transform: style.rotate ? `rotate(${style.rotate}deg)` : undefined,
        filter: style.grunge ? 'url(#telop-grunge)' : undefined,
      }}
    >
      {style.grunge && (
        <svg width="0" height="0" style={{ position: 'absolute' }}>
          <filter id="telop-grunge" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3.2 0 0 0 2.35"
              result="holes"
            />
            <feComposite in="SourceGraphic" in2="holes" operator="in" result="eroded" />
            <feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="2" seed="3" result="warp" />
            <feDisplacementMap in="eroded" in2="warp" scale="7" />
          </filter>
        </svg>
      )}
      {style.strokes.map((l, i) => (
        <span
          key={i}
          aria-hidden
          style={{
            ...base,
            position: 'absolute',
            inset: 0,
            color: l.color,
            WebkitTextStroke: `${l.w * fontSize}px ${l.color}`,
            transform: `translate(${(l.dx ?? 0) * fontSize}px, ${(l.dy ?? 0) * fontSize}px)`,
            filter: l.blur ? `blur(${l.blur * fontSize}px)` : undefined,
          }}
        >
          <Segs segs={style.segs} />
        </span>
      ))}
      <span style={{ ...base, position: 'relative', textShadow: style.textShadow }}>
        <Segs segs={style.segs} render={(s) => clipText(s.fill ?? style.fill)} />
      </span>
      {showSheen && (
        <span
          aria-hidden
          style={{
            ...base,
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            backgroundImage:
              'linear-gradient(110deg, transparent 28%, rgba(255,255,255,0.95) 50%, transparent 72%)',
            backgroundSize: '220% 100%',
            backgroundPosition: sheenBgPos,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          <Segs segs={style.segs} />
        </span>
      )}
    </div>
  );
};

/** Per-style entrance motion so every telop also *moves* differently. */
const useEntrance = (kind: Entrance, f: number): React.CSSProperties => {
  const { fps } = useVideoConfig();
  const sp = (cfg: Parameters<typeof spring>[0]['config']) => spring({ frame: f, fps, config: cfg });
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

  switch (kind) {
    case 'pop': {
      const p = sp({ damping: 9, stiffness: 340, mass: 0.6 });
      return { transform: `scale(${interpolate(p, [0, 0.55, 1], [1.7, 0.92, 1])})`, opacity: interpolate(f, [0, 3], [0, 1], clamp) };
    }
    case 'drop': {
      const p = sp({ damping: 8, stiffness: 260, mass: 0.7 });
      return { transform: `translateY(${interpolate(p, [0, 1], [-420, 0])}px)` };
    }
    case 'swing': {
      const p = sp({ damping: 10, stiffness: 240, mass: 0.7 });
      return {
        transform: `translateX(${interpolate(p, [0, 1], [-700, 0])}px) rotate(${interpolate(p, [0, 1], [-35, 0])}deg)`,
      };
    }
    case 'blur': {
      const p = sp({ damping: 200, stiffness: 180 });
      return {
        opacity: p,
        filter: `blur(${interpolate(p, [0, 1], [24, 0])}px)`,
        transform: `scale(${interpolate(p, [0, 1], [1.12, 1])})`,
        letterSpacing: `${interpolate(p, [0, 1], [0.35, 0])}em`,
      };
    }
    case 'stamp': {
      const p = sp({ damping: 13, stiffness: 420, mass: 0.8 });
      return {
        transform: `scale(${interpolate(p, [0, 1], [2.6, 1])}) rotate(${interpolate(p, [0, 1], [-14, -3])}deg)`,
        opacity: interpolate(f, [0, 4], [0, 1], clamp),
      };
    }
    case 'slam': {
      const p = sp({ damping: 14, stiffness: 300, mass: 0.6 });
      return {
        transform: `translateX(${interpolate(p, [0, 1], [760, 0])}px) skewX(${interpolate(p, [0, 0.8, 1], [-28, 6, 0])}deg)`,
      };
    }
    case 'shake': {
      const p = sp({ damping: 10, stiffness: 320, mass: 0.6 });
      const amp = interpolate(f, [3, 22], [26, 0], clamp);
      return {
        transform: `translateX(${Math.sin(f * 2.4) * amp}px) scale(${interpolate(p, [0, 1], [0.3, 1])})`,
      };
    }
    case 'glitch': {
      const on = f > 16 || random(`g${f}`) > 0.35;
      const jx = f < 16 ? (random(`x${f}`) - 0.5) * 60 : 0;
      const jy = f < 16 ? (random(`y${f}`) - 0.5) * 20 : 0;
      return { opacity: on ? 1 : 0.15, transform: `translate(${jx}px, ${jy}px)` };
    }
  }
};

export const AnimatedTelop: React.FC<{
  style: TelopStyle;
  fontSize: number;
  startFrame: number;
  exitFrame?: number;
  withSheen?: boolean;
}> = ({ style, fontSize, startFrame, exitFrame, withSheen = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - startFrame);
  const motion = useEntrance(style.entrance, f);
  const exit =
    exitFrame === undefined
      ? 1
      : interpolate(frame, [exitFrame - 4, exitFrame], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Left-to-right "キラーン" light reflection sweep across the letters
  const sheenProgress = withSheen
    ? interpolate(f, [6, 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : undefined;
  const sparklePop = withSheen
    ? spring({ frame: Math.max(0, f - 16), fps, config: { damping: 12, stiffness: 260 } })
    : 0;
  const sparkleScale = withSheen
    ? interpolate(sparklePop, [0, 0.5, 1], [0, 1.3, 0])
    : 0;

  return (
    <div
      style={{
        ...motion,
        position: 'relative',
        opacity: (typeof motion.opacity === 'number' ? motion.opacity : 1) * exit,
        fontSize: 0,
      }}
    >
      {style.entrance === 'glitch' && f < 16 && (
        <>
          <div className="absolute inset-0" style={{ transform: 'translate(-10px,0)', opacity: 0.6, mixBlendMode: 'screen', filter: 'drop-shadow(0 0 0 #ff0040) hue-rotate(-60deg)' }}>
            <StyledTelop style={style} fontSize={fontSize} />
          </div>
          <div className="absolute inset-0" style={{ transform: 'translate(10px,0)', opacity: 0.6, mixBlendMode: 'screen', filter: 'hue-rotate(120deg)' }}>
            <StyledTelop style={style} fontSize={fontSize} />
          </div>
        </>
      )}
      <div className="relative">
        <StyledTelop style={style} fontSize={fontSize} sheenProgress={sheenProgress} />
        {withSheen && sparkleScale > 0.02 && (
          <svg
            viewBox="0 0 24 24"
            className="absolute -top-4 -right-5 w-12 h-12 text-white pointer-events-none"
            style={{
              transform: `scale(${sparkleScale}) rotate(${f * 6}deg)`,
              filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.9))',
            }}
          >
            <path
              fill="currentColor"
              d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
            />
          </svg>
        )}
      </div>
    </div>
  );
};
