import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import graphPaperTex from '../assets/photons/tex_graph_paper.png';
import chalkTex0 from '../assets/photons/tex_chalk_0.png';
import chalkTex1 from '../assets/photons/tex_chalk_1.png';
import chalkTex2 from '../assets/photons/tex_chalk_2.png';
import chalkTex3 from '../assets/photons/tex_chalk_3.png';
import photonsSfx from '../assets/photons/photons_sfx.wav';

const CHALK_PLATES = [chalkTex0, chalkTex1, chalkTex2, chalkTex3];
const FONT_MAIN = '"Helvetica Neue", "Noto Sans JP", "Yu Gothic UI", sans-serif';

/**
 * Equilateral triangle SVG points centered at (0, 0) with circumradius R
 */
const eqTrianglePoints = (r: number): string => {
  const pts = [0, 1, 2].map((i) => {
    const a = (-90 + i * 120) * (Math.PI / 180);
    return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
  });
  return pts.join(' ');
};

/**
 * True 3-channel RGB Chromatic Aberration Typography (Photons in Time style)
 */
const ChromaticType: React.FC<{
  text: string;
  fontSize: number;
  offsetPx: number;
  opacity: number;
  lightMode?: boolean;
}> = ({ text, fontSize, offsetPx, opacity, lightMode = false }) => {
  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: FONT_MAIN,
    fontSize,
    fontWeight: 700,
    letterSpacing: '0.06em',
    whiteSpace: 'nowrap',
    userSelect: 'none',
  };

  if (lightMode) {
    // Subtractive print misregistration on aged graph paper
    return (
      <div style={{ position: 'relative', width: '100%', height: fontSize * 1.5, opacity }}>
        <div
          style={{
            ...baseStyle,
            color: '#D90404',
            transform: `translate(${-offsetPx}px, ${offsetPx * 0.4}px)`,
            mixBlendMode: 'multiply',
            opacity: 0.72,
          }}
        >
          {text}
        </div>
        <div
          style={{
            ...baseStyle,
            color: '#0814A8',
            transform: `translate(${offsetPx}px, ${-offsetPx * 0.4}px)`,
            mixBlendMode: 'multiply',
            opacity: 0.72,
          }}
        >
          {text}
        </div>
        <div style={{ ...baseStyle, color: '#0A0A0C' }}>{text}</div>
      </div>
    );
  }

  // Additive optical refraction + white halation on dark chalkboard
  return (
    <div style={{ position: 'relative', width: '100%', height: fontSize * 1.5, opacity }}>
      <div
        style={{
          ...baseStyle,
          color: '#FF1A1A',
          transform: `translate(${-offsetPx}px, 0px)`,
          mixBlendMode: 'screen',
          filter: 'blur(0.6px)',
        }}
      >
        {text}
      </div>
      <div
        style={{
          ...baseStyle,
          color: '#1DFF1D',
          transform: `translate(0px, ${-offsetPx * 0.35}px)`,
          mixBlendMode: 'screen',
        }}
      >
        {text}
      </div>
      <div
        style={{
          ...baseStyle,
          color: '#2B4BFF',
          transform: `translate(${offsetPx}px, ${offsetPx * 0.35}px)`,
          mixBlendMode: 'screen',
          filter: 'blur(0.6px)',
        }}
      >
        {text}
      </div>
      <div
        style={{
          ...baseStyle,
          color: '#FFFFFF',
          textShadow: '0 0 26px rgba(255,255,255,0.55), 0 0 8px rgba(255,255,255,0.75)',
          opacity: 0.92,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const Scene05PhotonsTribute: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Authentic 12fps analog filmstrip texture boil (changes plate every 5 frames)
  const boilIndex = Math.floor(frame / 5) % CHALK_PLATES.length;
  const microJitterX = ((Math.floor(frame / 5) * 7) % 5) - 2;
  const microJitterY = ((Math.floor(frame / 5) * 11) % 5) - 2;

  // =========================================================================
  // ACT 1 (0..110): Chalkboard Spirograph & Dual-Beam Photon Rays
  // =========================================================================
  const a1Draw = interpolate(frame, [4, 72], [2200, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const a1BeamX = interpolate(frame, [28, 96], [-2200, 2200], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const a1TextOpacity = interpolate(frame, [38, 52, 98, 108], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // =========================================================================
  // ACT 2 (110..230): Aged 1960s Graph Paper + Subtractive RGB Gel Pinwheel
  // =========================================================================
  const a2f = frame - 110;
  // First 36 frames: crisp aligned black triangle with subtle RGB registration fringe
  // Next 84 frames: accelerates into high-velocity RGB pinwheel with 14-sample shutter blur
  const spinT = interpolate(a2f, [32, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  const baseAngle = spinT * 420;
  const fanSpread = interpolate(a2f, [26, 85, 120], [2.2, 26, 38], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const blurSpread = interpolate(a2f, [38, 115], [0, 28], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const triScale = spring({
    frame: a2f,
    fps,
    config: { damping: 18, stiffness: 180, mass: 0.9 },
  });

  // 14-step rotational shutter-blur samples (recreates step_8_shot_3.png radial blur!)
  const SHUTTER_SAMPLES = 12;

  // =========================================================================
  // ACT 3 (230..350): Ultramarine Blue Grid + Packed Charcoal Circle Matrix
  // =========================================================================
  const a3f = frame - 230;
  const a3BurstX = interpolate(a3f, [0, 120], [-200, 2120]);
  const a3BurstY = interpolate(a3f, [0, 120], [920, 140]);
  const COLS = 16;
  const ROWS = 9;

  // =========================================================================
  // ACT 4 (350..475): Chalkboard Void + Additive RGB Triangles + Chromatic Type
  // =========================================================================
  const a4f = frame - 350;
  const a4Orbit = interpolate(a4f, [0, 125], [0, 110]);
  const a4Radius = interpolate(a4f, [0, 28, 100, 125], [960, 580, 540, 80], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const a4TextIn = interpolate(a4f, [14, 28, 108, 120], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const a4Aberration = interpolate(a4f, [14, 34, 95, 120], [12, 4.5, 4.5, 14], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // =========================================================================
  // ACT 5 (475..600): Optical Flash -> Final 1960s Graph Paper Specimen
  // =========================================================================
  const a5f = frame - 475;
  const a5Flash = interpolate(a5f, [0, 10], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const a5OrbitDraw = interpolate(a5f, [8, 65], [2400, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const a5TextOpacity = interpolate(a5f, [16, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const a5Fringe = interpolate(a5f, [16, 48], [7, 2.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#08080A', overflow: 'hidden' }}>
      <Audio src={photonsSfx} />

      {/* ================= ACT 1 (0..110): Chalkboard Spirograph & Dual Beams ================= */}
      {frame < 110 && (
        <AbsoluteFill>
          <Img
            src={CHALK_PLATES[boilIndex]}
            style={{
              width: '102%',
              height: '102%',
              objectFit: 'cover',
              transform: `translate(${microJitterX - 10}px, ${microJitterY - 10}px)`,
            }}
          />

          <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
            {/* Diagonal chalk construction lines */}
            <g stroke="#D8D8D8" strokeWidth={1.6} opacity={0.34}>
              <line x1={0} y1={180} x2={1920} y2={900} />
              <line x1={0} y1={900} x2={1920} y2={180} />
              <line x1={420} y1={0} x2={1500} y2={1080} />
              <line x1={1500} y1={0} x2={420} y2={1080} />
              <line x1={0} y1={540} x2={1920} y2={540} />
            </g>

            {/* Orbital chalk spirograph circles */}
            {[0, 30, 60, 90, 120, 150].map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const cx = 960 + Math.cos(rad) * 140;
              const cy = 540 + Math.sin(rad) * 140;
              return (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={290}
                  fill="none"
                  stroke="#E8E8EC"
                  strokeWidth={2}
                  opacity={0.48}
                  strokeDasharray={2200}
                  strokeDashoffset={Math.max(0, a1Draw - idx * 80)}
                />
              );
            })}

            {/* Dual-stripe Photon Beams (Acid Yellow + Warm Cream) */}
            <g transform={`translate(${a1BeamX}, 0)`}>
              <rect
                x={0}
                y={522}
                width={1500}
                height={14}
                fill="#E8E61E"
                opacity={0.94}
                style={{ filter: 'drop-shadow(0 0 18px rgba(232,230,30,0.85))' }}
              />
              <rect
                x={120}
                y={544}
                width={1380}
                height={10}
                fill="#F4E2C8"
                opacity={0.9}
                style={{ filter: 'drop-shadow(0 0 14px rgba(244,226,200,0.75))' }}
              />
            </g>
          </svg>

          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <ChromaticType
              text="光には、時間がない"
              fontSize={68}
              offsetPx={3.2}
              opacity={a1TextOpacity}
            />
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ================= ACT 2 (110..230): 1960s Graph Paper + Subtractive RGB Pinwheel ================= */}
      {frame >= 110 && frame < 230 && (
        <AbsoluteFill>
          <Img
            src={graphPaperTex}
            style={{
              width: '102%',
              height: '102%',
              objectFit: 'cover',
              transform: `translate(${microJitterX * 0.6 - 8}px, ${microJitterY * 0.6 - 8}px)`,
            }}
          />

          {/* Fine ink diagonal ray-tracing projection lines extending off-frame */}
          <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
            <g stroke="#3A3832" strokeWidth={1.6} opacity={0.58}>
              <line x1={960} y1={540} x2={0} y2={980} />
              <line x1={960} y1={540} x2={1920} y2={960} />
              <line x1={960} y1={540} x2={1220} y2={0} />
              <line x1={960} y1={540} x2={460} y2={1080} />
              <line x1={960} y1={540} x2={1920} y2={380} />
              <line x1={960} y1={540} x2={0} y2={420} />
            </g>
          </svg>

          {/* Subtractive Multiply RGB Color-Gel Triangles with 12-Sample Rotational Shutter Blur */}
          <svg
            width={1920}
            height={1080}
            style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
          >
            <g transform={`translate(960, 560) scale(${triScale})`}>
              {[
                { color: '#D90404', offset: -fanSpread, shiftX: -8, shiftY: 6 },
                { color: '#19B819', offset: 0, shiftX: 0, shiftY: 0 },
                { color: '#0814A8', offset: fanSpread, shiftX: 8, shiftY: -5 },
              ].map((gel, gelIdx) => (
                <g key={gelIdx} style={{ mixBlendMode: 'multiply' }}>
                  {Array.from({ length: SHUTTER_SAMPLES }).map((_, sIdx) => {
                    const ratio = sIdx / (SHUTTER_SAMPLES - 1);
                    const sampleAngle = baseAngle + gel.offset - ratio * blurSpread;
                    const sampleOpacity =
                      blurSpread < 1
                        ? sIdx === 0
                          ? 0.96
                          : 0
                        : Math.pow(1 - ratio, 1.55) * 0.42 + (sIdx === 0 ? 0.55 : 0);
                    return (
                      <polygon
                        key={sIdx}
                        points={eqTrianglePoints(340)}
                        fill={gel.color}
                        opacity={sampleOpacity}
                        transform={`translate(${gel.shiftX * (1 - spinT)}, ${gel.shiftY * (1 - spinT)}) rotate(${sampleAngle})`}
                      />
                    );
                  })}
                </g>
              ))}
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ================= ACT 3 (230..350): Ultramarine Blue Circle-Grid Matrix ================= */}
      {frame >= 230 && frame < 350 && (
        <AbsoluteFill style={{ backgroundColor: '#0008B8' }}>
          {/* Luminous white optical photon burst traveling behind the packed circles */}
          <div
            style={{
              position: 'absolute',
              width: 1100,
              height: 1100,
              borderRadius: '50%',
              left: a3BurstX - 550,
              top: a3BurstY - 550,
              background:
                'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(210,230,255,0.85) 26%, rgba(0,8,184,0) 68%)',
            }}
          />

          {/* Packed Matte Dark-Charcoal Circle Array */}
          <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
            {Array.from({ length: ROWS }).map((_, r) =>
              Array.from({ length: COLS }).map((__, c) => {
                const cx = c * 120 + 60;
                const cy = r * 120 + 60;
                const dx = cx - a3BurstX;
                const dy = cy - a3BurstY;
                const d = Math.sqrt(dx * dx + dy * dy);
                const wave = interpolate(d, [0, 380, 760], [0.68, 0.92, 0.98], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return (
                  <circle
                    key={`${r}-${c}`}
                    cx={cx}
                    cy={cy}
                    r={57 * wave}
                    fill="#0D0D10"
                  />
                );
              }),
            )}
          </svg>

          {/* Subtle analog dust overlay */}
          <Img
            src={CHALK_PLATES[boilIndex]}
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

      {/* ================= ACT 4 (350..475): Chalkboard + Additive RGB Triangles + Chromatic Type ================= */}
      {frame >= 350 && frame < 475 && (
        <AbsoluteFill>
          <Img
            src={CHALK_PLATES[boilIndex]}
            style={{
              width: '102%',
              height: '102%',
              objectFit: 'cover',
              transform: `translate(${microJitterX - 10}px, ${microJitterY - 10}px)`,
            }}
          />

          {/* Diagonal Chalk Construction Grid */}
          <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
            <g stroke="#DCDCE0" strokeWidth={1.4} opacity={0.28}>
              <line x1={0} y1={320} x2={1920} y2={760} />
              <line x1={0} y1={840} x2={1920} y2={210} />
              <line x1={620} y1={0} x2={1320} y2={1080} />
            </g>

            {/* Three Luminous Additive RGB Triangles Orbiting Outer Frame */}
            {[
              { color: '#FF1A1A', angleOffset: -55, glow: 'rgba(255,26,26,0.65)' },
              { color: '#1DFF1D', angleOffset: 155, glow: 'rgba(29,255,29,0.55)' },
              { color: '#1D2BFF', angleOffset: 25, glow: 'rgba(29,43,255,0.65)' },
            ].map((tri, idx) => {
              const rad = ((a4Orbit + tri.angleOffset) * Math.PI) / 180;
              const tx = 960 + Math.cos(rad) * a4Radius;
              const ty = 540 + Math.sin(rad) * (a4Radius * 0.72);
              return (
                <polygon
                  key={idx}
                  points={eqTrianglePoints(155)}
                  fill={tri.color}
                  transform={`translate(${tx}, ${ty}) rotate(${a4Orbit * 1.4 + idx * 120})`}
                  style={{
                    mixBlendMode: 'screen',
                    filter: `drop-shadow(0 0 28px ${tri.glow})`,
                  }}
                />
              );
            })}
          </svg>

          {/* Centered Chromatic-Aberration Typography */}
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <ChromaticType
              text="光速では、止まっている"
              fontSize={76}
              offsetPx={a4Aberration}
              opacity={a4TextIn}
            />
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ================= ACT 5 (475..600): Optical Flash -> Aged 1960s Specimen Closing ================= */}
      {frame >= 475 && (
        <AbsoluteFill>
          <Img
            src={graphPaperTex}
            style={{
              width: '102%',
              height: '102%',
              objectFit: 'cover',
              transform: `translate(${microJitterX * 0.5 - 8}px, ${microJitterY * 0.5 - 8}px)`,
            }}
          />

          <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
            {/* Concentric fine ink orbital rings */}
            {[240, 340, 440].map((r, idx) => (
              <circle
                key={idx}
                cx={960}
                cy={540}
                r={r}
                fill="none"
                stroke="#3A3832"
                strokeWidth={idx === 1 ? 2.2 : 1.3}
                opacity={idx === 1 ? 0.52 : 0.3}
                strokeDasharray={2400}
                strokeDashoffset={Math.max(0, a5OrbitDraw - idx * 140)}
              />
            ))}
            {/* Diagonal optical axes */}
            <line x1={0} y1={540} x2={1920} y2={540} stroke="#3A3832" strokeWidth={1.2} opacity={0.28} />
            <line x1={960} y1={0} x2={960} y2={1080} stroke="#3A3832" strokeWidth={1.2} opacity={0.28} />
          </svg>

          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <ChromaticType
              text="光の速さで、時は止まる"
              fontSize={74}
              offsetPx={a5Fringe}
              opacity={a5TextOpacity}
              lightMode
            />
          </AbsoluteFill>

          {/* Optical White Flash Decay */}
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
