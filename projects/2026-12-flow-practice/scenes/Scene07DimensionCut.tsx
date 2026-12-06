import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import refAnimeStill from '../assets/ref_anime_girl.jpg';
import refClayStill from '../assets/ref_clay_char.jpg';
import clip02Anime from '../assets/clip02_anime_girl.mp4';
import clip03Clay from '../assets/clip03_clay_char.mp4';
import chalk0 from '../assets/short30/tex_chalk_9x16_0.png';
import chalk1 from '../assets/short30/tex_chalk_9x16_1.png';
import chalk2 from '../assets/short30/tex_chalk_9x16_2.png';
import chalk3 from '../assets/short30/tex_chalk_9x16_3.png';
import soundtrack from '../assets/dimension/dimension_128bpm.wav';

const GRAIN_PLATES = [chalk0, chalk1, chalk2, chalk3];
const FONT_JP = '"Noto Sans JP", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", sans-serif';

/**
 * Exact 28-frame beat grid @ 60fps (128.57 BPM):
 * - Half-beat = 14f (0.233s)
 * - 1 Beat    = 28f (0.467s)
 * - 2 Beats   = 56f (0.933s)
 * - 4 Beats   = 112f (1.867s)
 *
 * Concept: Still-to-Motion Magic Trick across 2 unified windy worlds
 * (2D Hand-Drawn Manga Sky + 3D Stop-Motion Clay Meadow).
 * - Zero corporate/AI talking-head clash
 * - Zero uniform slide-up fade-ins (0-frame hard beat cuts + bespoke closing tracking settle)
 * - Zero category labels or AI platitudes
 * - Zero face-covering text (climax breathes unobstructed; dedicated closing card)
 */

const BottomScrim: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        'linear-gradient(180deg, rgba(10,10,12,0) 48%, rgba(10,10,12,0.56) 76%, rgba(10,10,12,0.84) 100%)',
      pointerEvents: 'none',
    }}
  />
);

/**
 * 0-frame hard-cut editorial typography (strictly obeys Anti-AI-Slop UI Rule #8)
 */
const HardCutType: React.FC<{
  lines: string[];
  fontSize: number;
  centered?: boolean;
  bottom?: number;
}> = ({ lines, fontSize, centered = false, bottom = 440 }) => (
  <div
    style={{
      position: 'absolute',
      left: 64,
      right: 64,
      ...(centered ? { top: '50%', transform: 'translateY(-50%)' } : { bottom }),
      textAlign: 'center',
      fontFamily: FONT_JP,
      fontSize,
      fontWeight: 900,
      lineHeight: 1.24,
      letterSpacing: '0.06em',
      color: '#F7F4EC',
      textShadow: '0 6px 26px rgba(0, 0, 0, 0.7), 0 2px 6px rgba(0, 0, 0, 0.88)',
      pointerEvents: 'none',
    }}
  >
    {lines.map((line, i) => (
      <div key={i}>{line}</div>
    ))}
  </div>
);

/**
 * Tactile frozen still-frame specimen (1-beat freeze before bursting into full-bleed motion)
 */
const FrozenStillPlate: React.FC<{ src: string; objectPosition?: string }> = ({
  src,
  objectPosition = '50% 35%',
}) => (
  <AbsoluteFill
    style={{
      backgroundColor: '#111114',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '180px 92px',
    }}
  >
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#F3EFE6',
        padding: 20,
        boxShadow: '0 30px 90px rgba(0, 0, 0, 0.65)',
      }}
    >
      <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
        <Img
          src={src}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition,
            filter: 'contrast(1.04) saturate(0.92)',
          }}
        />
      </div>
    </div>
  </AbsoluteFill>
);

const CinemaGradeOverlay: React.FC<{ frame: number }> = ({ frame }) => {
  const plate = GRAIN_PLATES[Math.floor(frame / 5) % GRAIN_PLATES.length];
  return (
    <>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,246,230,0.02) 0%, rgba(10,12,18,0.30) 100%)',
          pointerEvents: 'none',
        }}
      />
      <Img
        src={plate}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          mixBlendMode: 'screen',
          opacity: 0.08,
          pointerEvents: 'none',
        }}
      />
    </>
  );
};

export const Scene07DimensionCut: React.FC = () => {
  const frame = useCurrentFrame();

  const zoom = (startF: number, endF: number, z0: number, z1: number) =>
    interpolate(frame, [startF, endF], [z0, z1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    });

  // 2-Band Widescreen Unseen Climax reveal (f 644..784)
  const wReveal = interpolate(frame, [644, 658], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });

  // Dedicated Closing Card (f 784..900): bespoke subtle tracking settle + clean tail fade
  const closeTrack = interpolate(frame, [784, 836], [0.16, 0.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const endFadeOut = interpolate(frame, [874, 900], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const audioVol = (f: number) =>
    interpolate(f, [874, 900], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0C0C0E', overflow: 'hidden' }}>
      <Audio src={soundtrack} volume={audioVol} />

      {/* =====================================================================
          ACT 1 — STILL-TO-MOTION MAGIC TRICK 1: 2D MANGA (f 0..168 = 6 beats)
          f 0..28 (1 beat): Frozen physical print of ref_anime_girl.jpg
          f 28..168 (5 beats): SNAPS ALIVE into full-bleed wind & sky pull-out!
         ===================================================================== */}
      <Sequence from={0} durationInFrames={28}>
        <FrozenStillPlate src={refAnimeStill} objectPosition="50% 35%" />
      </Sequence>

      <Sequence from={28} durationInFrames={140}>
        <AbsoluteFill>
          <OffthreadVideo
            src={clip02Anime}
            startFrom={10}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 35%',
              transform: `scale(${zoom(28, 168, 1.12, 1.01)})`,
            }}
          />
          {frame >= 56 && (
            <>
              <BottomScrim />
              <HardCutType
                lines={['一枚の絵が、', '風を受ける']}
                fontSize={88}
                bottom={440}
              />
            </>
          )}
        </AbsoluteFill>
      </Sequence>

      {/* =====================================================================
          ACT 2 — STILL-TO-MOTION MAGIC TRICK 2: 3D CLAY (f 168..336 = 6 beats)
          f 168..196 (1 beat): Frozen physical print of ref_clay_char.jpg
          f 196..336 (5 beats): SNAPS ALIVE into swaying grass & orange glasses!
         ===================================================================== */}
      <Sequence from={168} durationInFrames={28}>
        <FrozenStillPlate src={refClayStill} objectPosition="50% 22%" />
      </Sequence>

      <Sequence from={196} durationInFrames={140}>
        <AbsoluteFill>
          <OffthreadVideo
            src={clip03Clay}
            startFrom={15}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 25%',
              transform: `scale(${zoom(196, 336, 1.02, 1.12)})`,
            }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* =====================================================================
          ACT 3 — BREATHING CONTRAST & 128 BPM ACCELERATION (f 336..588 = 9 beats)
          f 336..420 (3 beats): Fresh mid-motion manga wind-swept close-up
          f 420..532 (4 beats): 28f beat cuts alternating clay & manga
          f 532..588 (2 beats): 14f half-beat double-time surge into silence
         ===================================================================== */}
      <Sequence from={336} durationInFrames={84}>
        <AbsoluteFill>
          <OffthreadVideo
            src={clip02Anime}
            startFrom={110}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 35%',
              transform: `scale(${zoom(336, 420, 1.04, 1.14)})`,
            }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* 28f exact beat cuts (all objectPosition framed — zero black bars possible!) */}
      <Sequence from={420} durationInFrames={28}>
        <OffthreadVideo
          src={clip03Clay}
          startFrom={150}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 22%',
            transform: 'scale(1.16)',
          }}
        />
      </Sequence>
      <Sequence from={448} durationInFrames={28}>
        <OffthreadVideo
          src={clip02Anime}
          startFrom={170}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 32%',
            transform: 'scale(1.18)',
          }}
        />
      </Sequence>
      <Sequence from={476} durationInFrames={28}>
        <OffthreadVideo
          src={clip03Clay}
          startFrom={185}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 18%',
            transform: 'scale(1.22)',
          }}
        />
      </Sequence>
      <Sequence from={504} durationInFrames={28}>
        <OffthreadVideo
          src={clip02Anime}
          startFrom={195}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 30%',
            transform: 'scale(1.22)',
          }}
        />
      </Sequence>

      {/* 14f exact half-beat double-time snap into dead silence */}
      <Sequence from={532} durationInFrames={14}>
        <OffthreadVideo
          src={clip03Clay}
          startFrom={120}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 18%',
            transform: 'scale(1.26)',
          }}
        />
      </Sequence>
      <Sequence from={546} durationInFrames={14}>
        <OffthreadVideo
          src={clip02Anime}
          startFrom={60}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 34%',
            transform: 'scale(1.28)',
          }}
        />
      </Sequence>
      <Sequence from={560} durationInFrames={14}>
        <OffthreadVideo
          src={clip03Clay}
          startFrom={205}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 18%',
            transform: 'scale(1.30)',
          }}
        />
      </Sequence>
      <Sequence from={574} durationInFrames={14}>
        <OffthreadVideo
          src={clip02Anime}
          startFrom={205}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 34%',
            transform: 'scale(1.32)',
          }}
        />
      </Sequence>

      {/* =====================================================================
          ACT 4 — DEAD-SILENCE BREATH DROP (f 588..644 = 2 FULL BEATS = 0.93s)
          0-frame hard cut on f588 -> full 0.93s settled read!
         ===================================================================== */}
      {frame >= 588 && frame < 644 && (
        <AbsoluteFill style={{ backgroundColor: '#0C0C0E' }}>
          <HardCutType
            lines={['止まっていた世界に、', '息を']}
            fontSize={88}
            centered
          />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          ACT 5A — UNSEEN 2-BAND WIDESCREEN CLIMAX (f 644..784 = 5 beats = 2.33s)
          ZERO text covering faces — both worlds breathe unobstructed!
          Uses fresh unseen late timestamps (startFrom=215)
         ===================================================================== */}
      <Sequence from={644} durationInFrames={140}>
        <AbsoluteFill style={{ backgroundColor: '#0C0C0E' }}>
          {/* Top Widescreen Band (1080 x 955): Manga Girl Looking Up at Blue Sky */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 1080,
              height: 955,
              overflow: 'hidden',
              transform: `translateX(${-wReveal * 1080}px)`,
            }}
          >
            <OffthreadVideo
              src={clip02Anime}
              startFrom={215}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 34%',
                transform: `scale(${zoom(644, 784, 1.08, 1.01)})`,
              }}
            />
          </div>

          {/* Bottom Widescreen Band (1080 x 955): 3D Clay Character in Windy Meadow */}
          <div
            style={{
              position: 'absolute',
              top: 965,
              left: 0,
              width: 1080,
              height: 955,
              overflow: 'hidden',
              transform: `translateX(${wReveal * 1080}px)`,
            }}
          >
            <OffthreadVideo
              src={clip03Clay}
              startFrom={215}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 22%',
                transform: `scale(${zoom(644, 784, 1.01, 1.09)})`,
              }}
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* =====================================================================
          ACT 5B — DEDICATED CLEAN CLOSING CARD (f 784..900 = 1.93s)
          Bespoke subtle letter-spacing settle, zero face overlap, clean tail
         ===================================================================== */}
      {frame >= 784 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#0C0C0E',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 72px',
            opacity: endFadeOut,
          }}
        >
          <div
            style={{
              fontFamily: FONT_JP,
              fontSize: 84,
              fontWeight: 900,
              lineHeight: 1.32,
              letterSpacing: `${closeTrack}em`,
              color: '#F7F4EC',
              textAlign: 'center',
            }}
          >
            <div>絵と立体に、</div>
            <div>命が宿る</div>
          </div>
        </AbsoluteFill>
      )}

      <CinemaGradeOverlay frame={frame} />
    </AbsoluteFill>
  );
};
