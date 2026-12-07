import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, MEDIA, PORTFOLIO_AUDIO_ANALYSIS, TIMELINE } from '../assets/assets';
import { EASE_OUT_EXPO, WhipZoomCamera } from '../components/EditorialChrome';
import { useBeatSync } from '../../../src/shared/motion/useBeatSync';

interface RapidHit {
  from: number;
  duration: number;
  clip: 'live' | 'anime' | 'clay' | 'serum';
  startFrom: number;
  scaleFrom: number;
  scaleTo: number;
  offsetY: number;
}

/**
 * 126 BPM varied musical cadence (28f = 1 beat, 14f = 0.5 beat):
 * Pure visual kinetic rhythm — varied framing (tight close-up vs medium) with zero sterile text cards!
 */
const RAPID_HITS: RapidHit[] = [
  { from: 0, duration: 28, clip: 'serum', startFrom: 120, scaleFrom: 1.24, scaleTo: 1.06, offsetY: 0 },
  { from: 28, duration: 14, clip: 'live', startFrom: 110, scaleFrom: 1.18, scaleTo: 1.08, offsetY: 36 },
  { from: 42, duration: 14, clip: 'anime', startFrom: 135, scaleFrom: 1.20, scaleTo: 1.08, offsetY: 44 },
  { from: 56, duration: 28, clip: 'clay', startFrom: 95, scaleFrom: 1.18, scaleTo: 1.04, offsetY: 20 },
  { from: 84, duration: 14, clip: 'serum', startFrom: 160, scaleFrom: 1.30, scaleTo: 1.12, offsetY: -20 },
  { from: 98, duration: 14, clip: 'live', startFrom: 165, scaleFrom: 1.16, scaleTo: 1.04, offsetY: 20 },
  { from: 112, duration: 28, clip: 'anime', startFrom: 185, scaleFrom: 1.16, scaleTo: 1.04, offsetY: 24 },
];

const QUAD_START = 140; // 140f -> 336f (196f = 3.27s): All 4 worlds unified in exact 9:16 540x960 Quad-Grid

/**
 * Scene 05 (15.4s - 21.0s / 336f): 126 BPM Musical Rapid Climax -> 4-World 2x2 Quad-Grid Finale
 */
export const Scene05QuadClimax: React.FC = () => {
  const frame = useCurrentFrame();
  const { beatPulse } = useBeatSync(PORTFOLIO_AUDIO_ANALYSIS);

  const srcMap = {
    live: MEDIA.clipLive,
    anime: MEDIA.clipAnime,
    clay: MEDIA.clipClay,
    serum: MEDIA.clipSerum,
  };

  const inQuad = frame >= QUAD_START;
  const activeHit = !inQuad
    ? RAPID_HITS.find((h) => frame >= h.from && frame < h.from + h.duration) ?? RAPID_HITS[0]
    : null;

  const quadPanels = [
    { src: MEDIA.clipLive, start: 85, delay: 0, dx: -140, dy: 0, pos: '50% 22%' },
    { src: MEDIA.clipAnime, start: 100, delay: 14, dx: 140, dy: 0, pos: '50% 22%' },
    { src: MEDIA.clipClay, start: 75, delay: 28, dx: 0, dy: 140, pos: '50% 25%' },
    { src: MEDIA.clipSerum, start: 90, delay: 42, dx: 0, dy: -140, pos: '50% 50%' },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <WhipZoomCamera
        durationInFrames={TIMELINE.scene05.duration}
        baseScale={1 + beatPulse * 0.015}
        enterWhip={true}
        exitWhip={true}
      >
        {!inQuad && activeHit && (
          <OffthreadVideo
            src={srcMap[activeHit.clip]}
            startFrom={activeHit.startFrom}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'contrast(1.12) saturate(1.10)',
              transform: `scale(${interpolate(
                frame - activeHit.from,
                [0, activeHit.duration],
                [activeHit.scaleFrom, activeHit.scaleTo],
                { easing: EASE_OUT_EXPO }
              )}) translateY(${activeHit.offsetY}px)`,
            }}
          />
        )}

        {inQuad && (
          <AbsoluteFill
            style={{
              display: 'grid',
              gridTemplateColumns: '540px 540px',
              gridTemplateRows: '960px 960px',
              backgroundColor: COLORS.black,
            }}
          >
            {quadPanels.map((panel, idx) => {
              const localQ = frame - QUAD_START - panel.delay;
              const p = interpolate(localQ, [0, 16], [0, 1], {
                easing: EASE_OUT_EXPO,
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const tx = interpolate(p, [0, 1], [panel.dx, 0]);
              const ty = interpolate(p, [0, 1], [panel.dy, 0]);
              return (
                <div
                  key={idx}
                  style={{
                    width: 540,
                    height: 960,
                    overflow: 'hidden',
                    borderRight: idx % 2 === 0 ? `3px solid ${COLORS.black}` : undefined,
                    borderBottom: idx < 2 ? `3px solid ${COLORS.black}` : undefined,
                    opacity: localQ >= 0 ? 1 : 0,
                    transform: `translate(${tx}px, ${ty}px)`,
                  }}
                >
                  <OffthreadVideo
                    src={panel.src}
                    startFrom={panel.start}
                    muted
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: panel.pos,
                      filter: idx === 3 ? 'contrast(1.18) saturate(1.26)' : 'contrast(1.07) saturate(1.06)',
                      transform: `scale(${1.02 + beatPulse * 0.025})`,
                    }}
                  />
                </div>
              );
            })}
          </AbsoluteFill>
        )}
      </WhipZoomCamera>

      {RAPID_HITS.map((h, i) => (
        <Sequence key={i} from={h.from} durationInFrames={14}>
          <Audio src={MEDIA.sfxShutter} volume={0.62} />
        </Sequence>
      ))}
      {[0, 14, 28, 42].map((d, i) => (
        <Sequence key={`q-${i}`} from={QUAD_START + d} durationInFrames={14}>
          <Audio src={MEDIA.sfxShutter} volume={0.65} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
