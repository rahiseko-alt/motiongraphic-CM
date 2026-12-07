import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_SANS, MEDIA } from '../assets/assets';
import { EASE_OUT_EXPO } from '../components/EditorialChrome';

interface ClimaxBeat {
  from: number;
  duration: number;
  kind: 'video' | 'card' | 'split3';
  clip?: 'live' | 'anime' | 'clay' | 'serum';
  startFrom?: number;
  word?: string;
  bg?: string;
  fg?: string;
}

/**
 * Varied musical rhythm on 126 BPM grid (28f = 1 beat, 14f = 0.5 beat).
 * Intertitle typography cards appear BETWEEN footage cuts — ZERO text stamped over faces!
 */
const CLIMAX_BEATS: ClimaxBeat[] = [
  { from: 0, duration: 28, kind: 'video', clip: 'live', startFrom: 85 },
  { from: 28, duration: 14, kind: 'card', word: '実写', bg: COLORS.black, fg: COLORS.white },
  { from: 42, duration: 28, kind: 'video', clip: 'anime', startFrom: 95 },
  { from: 70, duration: 14, kind: 'card', word: 'アニメ', bg: COLORS.white, fg: COLORS.black },
  { from: 84, duration: 28, kind: 'video', clip: 'clay', startFrom: 70 },
  { from: 112, duration: 14, kind: 'card', word: '立体', bg: COLORS.accent, fg: COLORS.white },
  { from: 126, duration: 14, kind: 'video', clip: 'serum', startFrom: 130 },
  { from: 140, duration: 88, kind: 'split3' },
];

/**
 * Scene 06 (19.2s - 23.0s / 228f): 126 BPM Musical Rapid Climax + Clean 3-Way Vertical Split
 */
export const Scene06RapidClimax: React.FC = () => {
  const frame = useCurrentFrame();

  const active =
    CLIMAX_BEATS.find((b) => frame >= b.from && frame < b.from + b.duration) ??
    CLIMAX_BEATS[CLIMAX_BEATS.length - 1];
  const localF = frame - active.from;

  const srcMap = {
    live: MEDIA.clipLive,
    anime: MEDIA.clipAnime,
    clay: MEDIA.clipClay,
    serum: MEDIA.clipSerum,
  };

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {active.kind === 'video' && active.clip && (
        <OffthreadVideo
          src={srcMap[active.clip]}
          startFrom={active.startFrom ?? 60}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.1) saturate(1.08)',
            transform: `scale(${interpolate(localF, [0, active.duration], [1.08, 1.0], {
              easing: EASE_OUT_EXPO,
            })})`,
          }}
        />
      )}

      {active.kind === 'card' && (
        <AbsoluteFill
          style={{
            backgroundColor: active.bg ?? COLORS.black,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 144,
              fontWeight: 900,
              color: active.fg ?? COLORS.white,
              letterSpacing: '-0.02em',
              transform: `scale(${interpolate(localF, [0, 10], [1.18, 1.0], {
                easing: EASE_OUT_EXPO,
                extrapolateRight: 'clamp',
              })})`,
            }}
          >
            {active.word}
          </div>
        </AbsoluteFill>
      )}

      {active.kind === 'split3' && (
        <AbsoluteFill style={{ display: 'flex', flexDirection: 'row' }}>
          {[
            { src: MEDIA.clipLive, start: 95, dir: -1 },
            { src: MEDIA.clipAnime, start: 105, dir: 1 },
            { src: MEDIA.clipClay, start: 80, dir: -1 },
          ].map((panel, idx) => {
            const p = interpolate(localF, [0, 16], [0, 1], {
              easing: EASE_OUT_EXPO,
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: '100%',
                  overflow: 'hidden',
                  borderRight: idx < 2 ? `4px solid ${COLORS.black}` : undefined,
                  transform: `translateY(${interpolate(p, [0, 1], [panel.dir * 160, 0])}px)`,
                }}
              >
                <OffthreadVideo
                  src={panel.src}
                  startFrom={panel.start}
                  muted
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {CLIMAX_BEATS.map((b, i) => (
        <Sequence key={i} from={b.from} durationInFrames={14}>
          <Audio src={MEDIA.sfxShutter} volume={b.kind === 'card' ? 0.72 : 0.55} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
