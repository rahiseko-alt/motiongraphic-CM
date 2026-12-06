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
import clip01Live from '../assets/clip01_liveaction_lipsync.mp4';
import clip02AnimeLip from '../assets/clip02_anime_lipsync.mp4';
import clip02AnimePull from '../assets/clip02_anime_girl.mp4';
import clip03ClayLip from '../assets/clip03_clay_lipsync.mp4';
import clip03ClayOrbit from '../assets/clip03_clay_char.mp4';
import graphTex from '../assets/short30/tex_graph_9x16.png';
import chalk0 from '../assets/short30/tex_chalk_9x16_0.png';
import chalk1 from '../assets/short30/tex_chalk_9x16_1.png';
import chalk2 from '../assets/short30/tex_chalk_9x16_2.png';
import chalk3 from '../assets/short30/tex_chalk_9x16_3.png';
import short30Sfx from '../assets/short30/short30_sfx.wav';

const CHALK_PLATES = [chalk0, chalk1, chalk2, chalk3];
const FONT_MAIN = '"Helvetica Neue", "Noto Sans JP", "Yu Gothic UI", sans-serif';

const eqTrianglePoints = (r: number): string =>
  [0, 1, 2]
    .map((i) => {
      const a = (-90 + i * 120) * (Math.PI / 180);
      return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
    })
    .join(' ');

/**
 * Chromatic aberration typography (no pills, no boxes, no English clutter)
 */
const ChromaticText: React.FC<{
  lines: string[];
  fontSize: number;
  offsetPx: number;
  opacity: number;
  lightMode?: boolean;
}> = ({ lines, fontSize, offsetPx, opacity, lightMode = false }) => {
  const containerStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    height: lines.length * fontSize * 1.45,
    opacity,
  };
  const layerBase: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: fontSize * 0.16,
    fontFamily: FONT_MAIN,
    fontSize,
    fontWeight: 800,
    letterSpacing: '0.05em',
    lineHeight: 1.25,
    textAlign: 'center',
  };

  if (lightMode) {
    return (
      <div style={containerStyle}>
        <div
          style={{
            ...layerBase,
            color: '#D90404',
            transform: `translate(${-offsetPx}px, ${offsetPx * 0.4}px)`,
            mixBlendMode: 'multiply',
            opacity: 0.72,
          }}
        >
          {lines.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
        <div
          style={{
            ...layerBase,
            color: '#0814A8',
            transform: `translate(${offsetPx}px, ${-offsetPx * 0.4}px)`,
            mixBlendMode: 'multiply',
            opacity: 0.72,
          }}
        >
          {lines.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
        <div style={{ ...layerBase, color: '#0A0A0C' }}>
          {lines.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div
        style={{
          ...layerBase,
          color: '#FF1A1A',
          transform: `translate(${-offsetPx}px, 0px)`,
          mixBlendMode: 'screen',
          filter: 'blur(0.6px)',
        }}
      >
        {lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
      <div
        style={{
          ...layerBase,
          color: '#1DFF1D',
          transform: `translate(0px, ${-offsetPx * 0.35}px)`,
          mixBlendMode: 'screen',
        }}
      >
        {lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
      <div
        style={{
          ...layerBase,
          color: '#2B4BFF',
          transform: `translate(${offsetPx}px, ${offsetPx * 0.35}px)`,
          mixBlendMode: 'screen',
          filter: 'blur(0.6px)',
        }}
      >
        {lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
      <div
        style={{
          ...layerBase,
          color: '#FFFFFF',
          textShadow: '0 0 24px rgba(255,255,255,0.5), 0 0 8px rgba(255,255,255,0.75)',
          opacity: 0.94,
        }}
      >
        {lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
    </div>
  );
};

/**
 * Clean broadcast-style editorial subtitle (zero rounded cards / pill boxes)
 */
const EditorialSubtitle: React.FC<{ text: string; opacity: number }> = ({ text, opacity }) => (
  <div
    style={{
      position: 'absolute',
      bottom: 200,
      left: 68,
      right: 68,
      opacity,
      textAlign: 'center',
      fontFamily: FONT_MAIN,
      fontSize: 48,
      fontWeight: 800,
      lineHeight: 1.4,
      letterSpacing: '0.04em',
      color: '#F7F5EE',
      textShadow: '0 4px 18px rgba(0,0,0,0.85), 0 1px 4px rgba(0,0,0,0.95)',
    }}
  >
    {text}
  </div>
);

/**
 * Deterministic floating dust particles (In The Arena atmosphere)
 */
const DustCurtain: React.FC<{ frame: number; color: string }> = ({ frame, color }) => (
  <svg
    width={1080}
    height={1920}
    style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
  >
    {Array.from({ length: 34 }).map((_, i) => {
      const seedX = (i * 197 + 43) % 1080;
      const baseY = (i * 271 + 89) % 1920;
      const speed = 0.7 + (i % 5) * 0.35;
      const y = (baseY - frame * speed + 3840) % 1920;
      const x = seedX + Math.sin(frame * 0.04 + i) * 18;
      const r = 1.6 + (i % 4) * 1.1;
      const op = 0.25 + ((i * 17) % 50) / 100;
      return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={op} />;
    })}
  </svg>
);

export const Scene06Short30s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 12fps analog texture boil
  const boilIdx = Math.floor(frame / 5) % CHALK_PLATES.length;
  const jitterX = ((Math.floor(frame / 5) * 7) % 5) - 2;
  const jitterY = ((Math.floor(frame / 5) * 11) % 5) - 2;

  // Duck synthesized optical score under the 3 Japanese lip-sync voice segments
  const sfxVolume = (f: number): number => {
    // Voice windows: Act 2 (300..658), Act 3 (658..940), Act 4 (1018..1300)
    const inVoice =
      (f >= 306 && f <= 648) ||
      (f >= 664 && f <= 936) ||
      (f >= 1024 && f <= 1296);
    return inVoice ? 0.16 : 0.92;
  };

  // =========================================================================
  // ACT 1 (0..300): Photons Optical Intro (Chalkboard -> 1960s RGB Pinwheel)
  // =========================================================================
  const a1Draw = interpolate(frame, [4, 88], [2200, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const a1BeamX = interpolate(frame, [24, 118], [-1500, 1500], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const a1TextOp = interpolate(frame, [32, 48, 118, 130], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Act 1B (132..300): 1960s Graph Paper + Subtractive RGB Pinwheel
  const a1bf = frame - 132;
  const spinT = interpolate(a1bf, [38, 168], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  const pinAngle = spinT * 440;
  const pinFan = interpolate(a1bf, [30, 108, 168], [2.4, 28, 42], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const pinBlur = interpolate(a1bf, [44, 155], [0, 30], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pinScale = spring({
    frame: a1bf,
    fps,
    config: { damping: 18, stiffness: 180, mass: 0.9 },
  });

  // =========================================================================
  // ACT 5 (1378..1800): 3-World Vertical Split -> Ultramarine Grid -> Specimen
  // =========================================================================
  const a5SplitF = frame - 1378;
  const a5GridF = frame - 1530;
  const a5BurstX = interpolate(a5GridF, [0, 126], [-120, 1200]);
  const a5BurstY = interpolate(a5GridF, [0, 126], [1780, 140]);

  const a5EndF = frame - 1656;
  const a5Flash = interpolate(a5EndF, [0, 10], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const a5OrbitDraw = interpolate(a5EndF, [8, 72], [2400, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const a5EndOp = interpolate(a5EndF, [18, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const a5EndFringe = interpolate(a5EndF, [18, 52], [7, 2.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#08080A', overflow: 'hidden' }}>
      <Audio src={short30Sfx} volume={sfxVolume} />

      {/* ================= ACT 1A (0..132): Chalkboard Spirograph & Dual Beams ================= */}
      {frame < 132 && (
        <AbsoluteFill>
          <Img
            src={CHALK_PLATES[boilIdx]}
            style={{
              width: '102%',
              height: '102%',
              objectFit: 'cover',
              transform: `translate(${jitterX - 8}px, ${jitterY - 8}px)`,
            }}
          />
          <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
            <g stroke="#D8D8D8" strokeWidth={1.6} opacity={0.34}>
              <line x1={0} y1={320} x2={1080} y2={1600} />
              <line x1={0} y1={1600} x2={1080} y2={320} />
              <line x1={0} y1={960} x2={1080} y2={960} />
              <line x1={540} y1={0} x2={540} y2={1920} />
            </g>
            {[0, 30, 60, 90, 120, 150].map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={idx}
                  cx={540 + Math.cos(rad) * 115}
                  cy={960 + Math.sin(rad) * 115}
                  r={275}
                  fill="none"
                  stroke="#E8E8EC"
                  strokeWidth={2}
                  opacity={0.48}
                  strokeDasharray={2200}
                  strokeDashoffset={Math.max(0, a1Draw - idx * 80)}
                />
              );
            })}
            <g transform={`translate(${a1BeamX}, 0)`}>
              <rect
                x={0}
                y={942}
                width={1080}
                height={14}
                fill="#E8E61E"
                opacity={0.94}
                style={{ filter: 'drop-shadow(0 0 18px rgba(232,230,30,0.85))' }}
              />
              <rect
                x={80}
                y={964}
                width={980}
                height={10}
                fill="#F4E2C8"
                opacity={0.9}
                style={{ filter: 'drop-shadow(0 0 14px rgba(244,226,200,0.75))' }}
              />
            </g>
          </svg>
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <ChromaticText
              lines={['一枚の絵が、', '喋りだす']}
              fontSize={76}
              offsetPx={3.6}
              opacity={a1TextOp}
            />
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ================= ACT 1B (132..300): 1960s Graph Paper + Subtractive RGB Pinwheel ================= */}
      {frame >= 132 && frame < 300 && (
        <AbsoluteFill>
          <Img
            src={graphTex}
            style={{
              width: '102%',
              height: '102%',
              objectFit: 'cover',
              transform: `translate(${jitterX * 0.6 - 8}px, ${jitterY * 0.6 - 8}px)`,
            }}
          />
          <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
            <g stroke="#3A3832" strokeWidth={1.6} opacity={0.55}>
              <line x1={540} y1={960} x2={0} y2={1640} />
              <line x1={540} y1={960} x2={1080} y2={1620} />
              <line x1={540} y1={960} x2={760} y2={0} />
              <line x1={540} y1={960} x2={220} y2={1920} />
              <line x1={540} y1={960} x2={1080} y2={680} />
              <line x1={540} y1={960} x2={0} y2={720} />
            </g>
            <g transform={`translate(540, 960) scale(${pinScale})`}>
              {[
                { color: '#D90404', offset: -pinFan, sx: -8, sy: 6 },
                { color: '#19B819', offset: 0, sx: 0, sy: 0 },
                { color: '#0814A8', offset: pinFan, sx: 8, sy: -5 },
              ].map((gel, gIdx) => (
                <g key={gIdx} style={{ mixBlendMode: 'multiply' }}>
                  {Array.from({ length: 12 }).map((_, sIdx) => {
                    const ratio = sIdx / 11;
                    const ang = pinAngle + gel.offset - ratio * pinBlur;
                    const op =
                      pinBlur < 1
                        ? sIdx === 0
                          ? 0.96
                          : 0
                        : Math.pow(1 - ratio, 1.55) * 0.42 + (sIdx === 0 ? 0.55 : 0);
                    return (
                      <polygon
                        key={sIdx}
                        points={eqTrianglePoints(310)}
                        fill={gel.color}
                        opacity={op}
                        transform={`translate(${gel.sx * (1 - spinT)}, ${gel.sy * (1 - spinT)}) rotate(${ang})`}
                      />
                    );
                  })}
                </g>
              ))}
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ================= ACT 2 (300..658): Live-Action Japanese Lip-Sync ================= */}
      <Sequence from={300} durationInFrames={358}>
        <AbsoluteFill>
          <OffthreadVideo
            src={clip01Live}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0) 64%, rgba(0,0,0,0.68) 100%)',
              pointerEvents: 'none',
            }}
          />
          <Img
            src={CHALK_PLATES[boilIdx]}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              mixBlendMode: 'screen',
              opacity: 0.12,
              pointerEvents: 'none',
            }}
          />
          <EditorialSubtitle
            text={
              frame < 470
                ? 'こんにちは、きょうは、'
                : 'あたらしい動画のテストをしています'
            }
            opacity={interpolate(frame, [315, 326, 636, 650], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ================= ACT 3 (658..1018): Anime Girl Lip-Sync + Optical Motion ================= */}
      <Sequence from={658} durationInFrames={282}>
        <AbsoluteFill>
          <OffthreadVideo
            src={clip02AnimeLip}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* Subtle Photons-style optical orbital arcs integrated into upper sky */}
          <svg
            width={1080}
            height={1920}
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            <g
              transform={`translate(540, 520) rotate(${(frame - 658) * 0.45})`}
              stroke="#FFFFFF"
              fill="none"
              opacity={0.34}
            >
              <circle r={420} strokeWidth={1.6} strokeDasharray="16 20" />
              <circle r={340} strokeWidth={1.2} />
            </g>
          </svg>
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0) 64%, rgba(8,16,32,0.72) 100%)',
              pointerEvents: 'none',
            }}
          />
          <EditorialSubtitle
            text={
              frame < 795
                ? '絵のなかの世界も、'
                : '声と動きで、生きてくるよ'
            }
            opacity={interpolate(frame, [670, 682, 922, 936], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Act 3B (940..1018): Crisp 1.3s Slow Pull-Out Cut with Distressed Paper Wipe */}
      <Sequence from={940} durationInFrames={78}>
        <AbsoluteFill>
          <OffthreadVideo
            src={clip02AnimePull}
            startFrom={60}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'rgba(8, 16, 32, 0.28)',
            }}
          >
            <ChromaticText
              lines={['線画のまま、動く']}
              fontSize={72}
              offsetPx={3.8}
              opacity={interpolate(frame, [946, 956, 1008, 1018], [0, 1, 1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })}
            />
          </AbsoluteFill>
        </AbsoluteFill>
      </Sequence>

      {/* ================= ACT 4 (1018..1378): 3D Clay Lip-Sync + In The Arena Dust ================= */}
      <Sequence from={1018} durationInFrames={282}>
        <AbsoluteFill>
          <OffthreadVideo
            src={clip03ClayLip}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <DustCurtain frame={frame - 1018} color="#F5EED0" />
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0) 64%, rgba(16,12,10,0.74) 100%)',
              pointerEvents: 'none',
            }}
          />
          <EditorialSubtitle
            text={
              frame < 1155
                ? '質感はそのまま。'
                : 'カメラも、言葉も、思いどおり'
            }
            opacity={interpolate(frame, [1030, 1042, 1282, 1296], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Act 4B (1300..1378): Crisp 1.3s Push-In & Orbit Cut */}
      <Sequence from={1300} durationInFrames={78}>
        <AbsoluteFill>
          <OffthreadVideo
            src={clip03ClayOrbit}
            startFrom={60}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <DustCurtain frame={frame - 1300} color="#F5EED0" />
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'rgba(16, 12, 10, 0.28)',
            }}
          >
            <ChromaticText
              lines={['質感を壊さず、寄る']}
              fontSize={72}
              offsetPx={3.8}
              opacity={interpolate(frame, [1306, 1316, 1368, 1378], [0, 1, 1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })}
            />
          </AbsoluteFill>
        </AbsoluteFill>
      </Sequence>

      {/* ================= ACT 5A (1378..1530): In The Arena 3-Slice Vertical Split-Screen ================= */}
      <Sequence from={1378} durationInFrames={152}>
        <AbsoluteFill style={{ backgroundColor: '#F3E8CE' }}>
          {[
            { src: clip01Live, left: 0, drift: interpolate(a5SplitF, [0, 152], [-40, 40]) },
            { src: clip02AnimePull, left: 364, drift: interpolate(a5SplitF, [0, 152], [45, -45]) },
            { src: clip03ClayOrbit, left: 728, drift: interpolate(a5SplitF, [0, 152], [-35, 35]) },
          ].map((strip, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: strip.left,
                width: 352,
                overflow: 'hidden',
              }}
            >
              <OffthreadVideo
                src={strip.src}
                muted
                style={{
                  width: '100%',
                  height: '112%',
                  objectFit: 'cover',
                  transform: `translateY(${strip.drift - 60}px)`,
                }}
              />
            </div>
          ))}
          <Img
            src={CHALK_PLATES[boilIdx]}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              mixBlendMode: 'screen',
              opacity: 0.18,
              pointerEvents: 'none',
            }}
          />
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'rgba(8, 8, 12, 0.34)',
            }}
          >
            <ChromaticText
              lines={['実写も、絵も、立体も']}
              fontSize={72}
              offsetPx={4.2}
              opacity={interpolate(a5SplitF, [12, 24, 134, 148], [0, 1, 1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })}
            />
          </AbsoluteFill>
        </AbsoluteFill>
      </Sequence>

      {/* ================= ACT 5B (1530..1656): Ultramarine Circle-Grid Optical Wave ================= */}
      {frame >= 1530 && frame < 1656 && (
        <AbsoluteFill style={{ backgroundColor: '#0008B8' }}>
          <div
            style={{
              position: 'absolute',
              width: 960,
              height: 960,
              borderRadius: '50%',
              left: a5BurstX - 480,
              top: a5BurstY - 480,
              background:
                'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(210,230,255,0.85) 26%, rgba(0,8,184,0) 68%)',
            }}
          />
          <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
            {Array.from({ length: 16 }).map((_, r) =>
              Array.from({ length: 9 }).map((__, c) => {
                const cx = c * 120 + 60;
                const cy = r * 120 + 60;
                const d = Math.hypot(cx - a5BurstX, cy - a5BurstY);
                const wave = interpolate(d, [0, 360, 720], [0.66, 0.92, 0.98], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return <circle key={`${r}-${c}`} cx={cx} cy={cy} r={57 * wave} fill="#0D0D10" />;
              }),
            )}
          </svg>
          <Img
            src={CHALK_PLATES[boilIdx]}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              mixBlendMode: 'screen',
              opacity: 0.22,
            }}
          />
        </AbsoluteFill>
      )}

      {/* ================= ACT 5C (1656..1800): 1960s Aged Graph Paper Specimen Closing ================= */}
      {frame >= 1656 && (
        <AbsoluteFill>
          <Img
            src={graphTex}
            style={{
              width: '102%',
              height: '102%',
              objectFit: 'cover',
              transform: `translate(${jitterX * 0.5 - 8}px, ${jitterY * 0.5 - 8}px)`,
            }}
          />
          <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
            {[220, 320, 420].map((r, idx) => (
              <circle
                key={idx}
                cx={540}
                cy={960}
                r={r}
                fill="none"
                stroke="#3A3832"
                strokeWidth={idx === 1 ? 2.2 : 1.3}
                opacity={idx === 1 ? 0.52 : 0.3}
                strokeDasharray={2400}
                strokeDashoffset={Math.max(0, a5OrbitDraw - idx * 140)}
              />
            ))}
            <line x1={0} y1={960} x2={1080} y2={960} stroke="#3A3832" strokeWidth={1.2} opacity={0.28} />
            <line x1={540} y1={0} x2={540} y2={1920} stroke="#3A3832" strokeWidth={1.2} opacity={0.28} />
          </svg>
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <ChromaticText
              lines={['実写も、絵も、立体も', '一本の映像に']}
              fontSize={68}
              offsetPx={a5EndFringe}
              opacity={a5EndOp}
              lightMode
            />
          </AbsoluteFill>
          {a5Flash > 0.01 && (
            <AbsoluteFill
              style={{
                backgroundColor: '#FFFFFF',
                opacity: a5Flash,
                pointerEvents: 'none',
              }}
            />
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
