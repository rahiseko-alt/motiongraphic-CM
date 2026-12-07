import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY, MEDIA, PORTFOLIO_AUDIO_ANALYSIS } from '../assets/assets';
import { FilmGrainOverlay } from '../components/EditorialChrome';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';
import { useBeatSync } from '../../../src/shared/motion/useBeatSync';

interface RapidBeatCut {
  from: number;
  duration: number;
  label: string;
  polarity: 'dark' | 'light' | 'accent';
  clip: 'live' | 'anime' | 'clay' | 'serum' | 'hook' | 'split3';
  startFrom: number;
}

const RAPID_CUTS: RapidBeatCut[] = [
  { from: 0, duration: 58, label: '実写表現', polarity: 'dark', clip: 'live', startFrom: 75 },
  { from: 58, duration: 58, label: 'アニメ表現', polarity: 'light', clip: 'anime', startFrom: 90 },
  { from: 116, duration: 58, label: '3D立体', polarity: 'accent', clip: 'clay', startFrom: 65 },
  { from: 174, duration: 58, label: '美容CM', polarity: 'dark', clip: 'serum', startFrom: 60 },
  { from: 232, duration: 114, label: '3世界同時進行', polarity: 'dark', clip: 'split3', startFrom: 80 },
  { from: 346, duration: 58, label: '126BPM 音ハメ', polarity: 'light', clip: 'hook', startFrom: 210 },
  { from: 404, duration: 58, label: 'YouTubeテロップ', polarity: 'accent', clip: 'live', startFrom: 130 },
  { from: 462, duration: 58, label: 'ワイプ演出', polarity: 'dark', clip: 'anime', startFrom: 140 },
  { from: 520, duration: 58, label: '色味補正', polarity: 'light', clip: 'serum', startFrom: 120 },
  { from: 578, duration: 112, label: '60fps 精密設計', polarity: 'accent', clip: 'hook', startFrom: 260 },
];

/**
 * Scene 07 (28.5s - 40.0s / 690f): 126 BPM 高速カット・3分割スプリット・極性反転MG連打
 */
export const Scene07RapidMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { beatPulse } = useBeatSync(PORTFOLIO_AUDIO_ANALYSIS);

  const active =
    RAPID_CUTS.find((c) => frame >= c.from && frame < c.from + c.duration) ??
    RAPID_CUTS[RAPID_CUTS.length - 1];

  const localF = frame - active.from;
  const slam = spring({ frame: localF, fps, config: SPRING_PRESETS.pop });

  const bgColor =
    active.polarity === 'light'
      ? COLORS.white
      : active.polarity === 'accent'
        ? COLORS.accent
        : COLORS.black;

  const textColor = active.polarity === 'light' ? COLORS.black : COLORS.white;

  const renderVideo = () => {
    if (active.clip === 'split3') {
      // 3-way vertical split showcasing all 3 original moving worlds simultaneously
      const splitExpand = spring({ frame: localF, fps, config: SPRING_PRESETS.snappy });
      return (
        <AbsoluteFill style={{ flexDirection: 'row', display: 'flex' }}>
          {[
            { src: MEDIA.clipLive, start: 80 },
            { src: MEDIA.clipAnime, start: 80 },
            { src: MEDIA.clipClay, start: 60 },
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                height: '100%',
                overflow: 'hidden',
                borderRight: idx < 2 ? `4px solid ${COLORS.accent}` : undefined,
                transform: `translateY(${interpolate(splitExpand, [0, 1], [idx % 2 === 0 ? -120 : 120, 0])}px)`,
              }}
            >
              <OffthreadVideo
                src={item.src}
                startFrom={item.start}
                muted
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          ))}
        </AbsoluteFill>
      );
    }

    const srcMap = {
      live: MEDIA.clipLive,
      anime: MEDIA.clipAnime,
      clay: MEDIA.clipClay,
      serum: MEDIA.clipSerum,
      hook: MEDIA.clipHookBg,
    };

    const tiltDeg = active.polarity === 'light' ? -3 : active.polarity === 'accent' ? 3 : 0;

    return (
      <AbsoluteFill
        style={{
          transform: `perspective(1000px) rotateY(${tiltDeg}deg) scale(${1.05 + beatPulse * 0.04})`,
        }}
      >
        <OffthreadVideo
          src={srcMap[active.clip]}
          startFrom={active.startFrom}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter:
              active.polarity === 'accent'
                ? 'contrast(1.22) saturate(1.15)'
                : 'contrast(1.1) saturate(1.06)',
          }}
        />
      </AbsoluteFill>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      {renderVideo()}

      {/* Polarity Tint Scrim */}
      <AbsoluteFill
        style={{
          backgroundColor:
            active.polarity === 'accent'
              ? 'rgba(232, 67, 45, 0.28)'
              : active.polarity === 'light'
                ? 'rgba(245, 243, 238, 0.16)'
                : 'rgba(11, 11, 13, 0.28)',
          pointerEvents: 'none',
        }}
      />

      {/* Giant Kinetic Word Slam */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 48px',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: active.clip === 'split3' ? 96 : 112,
            fontWeight: 900,
            color: textColor,
            textAlign: 'center',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            transform: `scale(${interpolate(slam, [0, 1], [1.28, 1])})`,
            WebkitTextStroke: active.polarity === 'light' ? `14px ${COLORS.white}` : `14px ${COLORS.black}`,
            paintOrder: 'stroke fill',
          }}
        >
          {active.label}
        </div>
      </AbsoluteFill>

      {/* Beat Shutter SFX on every rapid cut */}
      {RAPID_CUTS.map((cut, i) => (
        <Sequence key={i} from={cut.from} durationInFrames={16}>
          <Audio src={MEDIA.sfxShutter} volume={0.58} />
        </Sequence>
      ))}

      <FilmGrainOverlay />
    </AbsoluteFill>
  );
};
