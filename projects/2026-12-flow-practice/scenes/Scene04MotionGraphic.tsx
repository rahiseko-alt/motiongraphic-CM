import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';

const FONT_JP = '"Noto Sans JP", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", sans-serif';
const FONT_EN = '"Inter", "Helvetica Neue", "Arial Black", "Segoe UI", sans-serif';

const PALETTE = {
  obsidian: '#0A0A0D',
  paper: '#F4F2EC',
  vermilion: '#FF3B1F',
  acid: '#D9FF00',
  ink: '#111116',
  muted: '#8A8A96',
};

/**
 * Subtle deterministic procedural grain overlay (no random() so every frame is reproducible)
 */
const GrainOverlay: React.FC<{ frame: number }> = ({ frame }) => {
  const shiftX = (frame * 37) % 120;
  const shiftY = (frame * 53) % 120;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        opacity: 0.055,
        backgroundImage:
          'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), radial-gradient(rgba(0,0,0,0.8) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
        backgroundPosition: `${shiftX}px ${shiftY}px, ${shiftX + 9}px ${shiftY + 9}px`,
        mixBlendMode: 'overlay',
      }}
    />
  );
};

/**
 * Editorial registration corner marks & live timecode HUD
 */
const StudioHUD: React.FC<{ frame: number; dark: boolean }> = ({ frame, dark }) => {
  const color = dark ? 'rgba(244, 242, 236, 0.5)' : 'rgba(17, 17, 22, 0.45)';
  const sec = (frame / 60).toFixed(2);
  const frm = String(frame).padStart(3, '0');
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', padding: 54 }}>
      {/* Top row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          color,
          fontFamily: FONT_EN,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: '0.16em',
        }}
      >
        <span>+ STUDIO // REEL 04</span>
        <span>
          {sec}S / F{frm}
        </span>
      </div>
      {/* Corner crosshairs */}
      {[
        { top: 110, left: 54 },
        { top: 110, right: 54 },
        { bottom: 110, left: 54 },
        { bottom: 110, right: 54 },
      ].map((pos, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            ...pos,
            color,
            fontFamily: FONT_EN,
            fontSize: 28,
            fontWeight: 300,
            lineHeight: 1,
          }}
        >
          +
        </div>
      ))}
    </AbsoluteFill>
  );
};

export const Scene04MotionGraphic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // =========================================================================
  // BEAT 1 (0..44): Paper White -> Vermilion Iris + Giant Staggered Stomp
  // =========================================================================
  const b1Iris = spring({ frame, fps, config: { damping: 16, stiffness: 200, mass: 0.7 } });
  const b1Chars = ['止', 'め', 'る', 'な', '。'];
  const b1ZoomOut = interpolate(frame, [34, 44], [1, 14], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.exp),
  });

  // =========================================================================
  // BEAT 2 (44..84): Inverted Obsidian + 3 Alternating Kinetic Ribbons
  // =========================================================================
  const b2f = frame - 44;
  const b2Flash = frame >= 44 && frame <= 46;
  const ribbon1X = interpolate(b2f, [0, 40], [320, -480], { extrapolateLeft: 'clamp' });
  const ribbon2X = interpolate(b2f, [0, 40], [-420, 380], { extrapolateLeft: 'clamp' });
  const ribbon3X = interpolate(b2f, [0, 40], [280, -440], { extrapolateLeft: 'clamp' });
  const b2Skew = interpolate(b2f, [0, 10], [-14, -4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // =========================================================================
  // BEAT 3 (84..140): Diagonal Razor Wipe -> Giant 3D "60 FPS" Orbital Punch
  // =========================================================================
  const b3f = frame - 84;
  const b3Wipe = interpolate(b3f, [0, 14], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });
  const b3NumPop = spring({
    frame: b3f - 4,
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.8 },
  });
  const b3Invert = frame >= 116 && frame < 140;
  const b3RingDash = interpolate(b3f, [4, 34], [1885, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const b3RingRot = interpolate(b3f, [0, 56], [-30, 95]);
  const b3SubPop = spring({ frame: b3f - 32, fps, config: SPRING_PRESETS.snappy });

  // =========================================================================
  // BEAT 4 (140..204): Rapid-Fire "Don't Blink" 16-frame Cuts
  // =========================================================================
  const b4f = frame - 140;
  const b4Step = Math.floor(b4f / 16); // 0, 1, 2, 3
  const b4Local = b4f % 16;
  const b4Punch = spring({
    frame: b4Local,
    fps,
    config: { damping: 14, stiffness: 320, mass: 0.55 },
  });

  // =========================================================================
  // BEAT 5 (204..276): Rotating Square Match-Cut -> Swiss Editorial Poster
  // =========================================================================
  const b5f = frame - 204;
  const b5SquareScale = interpolate(b5f, [0, 14], [0.05, 2.8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });
  const b5Line1 = spring({ frame: b5f - 8, fps, config: SPRING_PRESETS.hero });
  const b5PillW = spring({ frame: b5f - 18, fps, config: SPRING_PRESETS.pop });
  const b5Line2 = spring({ frame: b5f - 22, fps, config: SPRING_PRESETS.pop });
  const b5PathDraw = interpolate(b5f, [20, 52], [600, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const b5ZoomMatch = interpolate(b5f, [58, 72], [1, 26], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.exp),
  });

  // =========================================================================
  // BEAT 6 (276..360): Match-Cut Obsidian Studio End-Card + Perimeter Stroke
  // =========================================================================
  const b6f = frame - 276;
  const b6BorderDash = interpolate(b6f, [0, 32], [5680, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const b6Title1 = spring({ frame: b6f - 6, fps, config: SPRING_PRESETS.hero });
  const b6Title2 = spring({ frame: b6f - 16, fps, config: SPRING_PRESETS.pop });
  const b6Sub = spring({ frame: b6f - 28, fps, config: SPRING_PRESETS.snappy });
  const b6DotPulse = interpolate(Math.sin(b6f * 0.22), [-1, 1], [0.85, 1.2]);

  const isDarkHUD =
    (frame >= 44 && frame < 84) ||
    b3Invert ||
    (frame >= 140 && frame < 204 && b4Step !== 0) ||
    frame >= 276;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.obsidian, overflow: 'hidden' }}>
      {/* ================= BEAT 1 (0..44) ================= */}
      {frame < 44 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* Expanding Vermilion Optical Circle */}
          <div
            style={{
              position: 'absolute',
              width: 780,
              height: 780,
              borderRadius: '50%',
              backgroundColor: PALETTE.vermilion,
              transform: `scale(${b1Iris * b1ZoomOut})`,
            }}
          />

          {/* Thin architectural crosshair lines */}
          <svg
            width={1080}
            height={1920}
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            <line
              x1={540}
              y1={0}
              x2={540}
              y2={1920}
              stroke={PALETTE.ink}
              strokeWidth={3}
              strokeDasharray={1920}
              strokeDashoffset={interpolate(frame, [0, 22], [1920, 0], {
                extrapolateRight: 'clamp',
              })}
              opacity={0.22}
            />
            <line
              x1={0}
              y1={960}
              x2={1080}
              y2={960}
              stroke={PALETTE.ink}
              strokeWidth={3}
              strokeDasharray={1080}
              strokeDashoffset={interpolate(frame, [0, 22], [1080, 0], {
                extrapolateRight: 'clamp',
              })}
              opacity={0.22}
            />
          </svg>

          {/* Staggered Giant Stomp Typography */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 6,
              transform: `scale(${interpolate(frame, [34, 44], [1, 1.6], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })})`,
              opacity: interpolate(frame, [36, 43], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            {b1Chars.map((ch, idx) => {
              const p = spring({
                frame: frame - idx * 3,
                fps,
                config: { damping: 11, stiffness: 280, mass: 0.6 },
              });
              return (
                <span
                  key={idx}
                  style={{
                    display: 'inline-block',
                    fontFamily: FONT_JP,
                    fontSize: 184,
                    fontWeight: 900,
                    color: PALETTE.paper,
                    letterSpacing: '-0.04em',
                    transform: `translateY(${interpolate(p, [0, 1], [180, 0])}px) scaleY(${interpolate(p, [0, 0.6, 1], [1.6, 0.9, 1])})`,
                    opacity: p,
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </div>

          {/* Vertical Kinetic Ticker on right margin */}
          <div
            style={{
              position: 'absolute',
              right: 36,
              top: 0,
              writingMode: 'vertical-rl',
              fontFamily: FONT_EN,
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: '0.28em',
              color: PALETTE.ink,
              opacity: 0.4,
              transform: `translateY(${interpolate(frame, [0, 44], [-200, 620])}px)`,
            }}
          >
            KINETIC TYPOGRAPHY // 60FPS // SWISS EDITORIAL MOTION
          </div>
        </AbsoluteFill>
      )}

      {/* ================= BEAT 2 (44..84) ================= */}
      {frame >= 44 && frame < 84 && (
        <AbsoluteFill
          style={{
            backgroundColor: b2Flash ? PALETTE.paper : PALETTE.obsidian,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 32,
              transform: `rotate(${b2Skew}deg) scale(1.18)`,
              width: '180%',
            }}
          >
            {/* Ribbon 1: Outline White */}
            <div
              style={{
                whiteSpace: 'nowrap',
                transform: `translateX(${ribbon1X}px)`,
                fontFamily: FONT_JP,
                fontSize: 148,
                fontWeight: 900,
                color: 'transparent',
                WebkitTextStroke: `4px ${PALETTE.paper}`,
                letterSpacing: '0.04em',
              }}
            >
              視線を奪え ・ 視線を奪え ・ 視線を奪え ・
            </div>

            {/* Ribbon 2: Acid Lime High-Contrast Banner */}
            <div
              style={{
                backgroundColor: PALETTE.acid,
                padding: '22px 0',
                whiteSpace: 'nowrap',
                transform: `translateX(${ribbon2X}px)`,
                fontFamily: FONT_JP,
                fontSize: 160,
                fontWeight: 900,
                color: PALETTE.obsidian,
                letterSpacing: '0.02em',
              }}
            >
              リズムを刻め // リズムを刻め // リズムを刻め //
            </div>

            {/* Ribbon 3: Solid Vermilion */}
            <div
              style={{
                whiteSpace: 'nowrap',
                transform: `translateX(${ribbon3X}px)`,
                fontFamily: FONT_JP,
                fontSize: 148,
                fontWeight: 900,
                color: PALETTE.vermilion,
                letterSpacing: '0.04em',
              }}
            >
              一秒で伝えろ ・ 一秒で伝えろ ・ 一秒で伝えろ ・
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= BEAT 3 (84..140) ================= */}
      {frame >= 84 && frame < 140 && (
        <AbsoluteFill
          style={{
            backgroundColor: b3Invert ? PALETTE.obsidian : PALETTE.vermilion,
            clipPath: `polygon(0 ${100 - b3Wipe}%, 100% ${Math.max(0, 100 - b3Wipe * 1.35)}%, 100% 100%, 0 100%)`,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* SVG Orbital Precision Ring */}
          <svg
            width={920}
            height={920}
            viewBox="0 0 920 920"
            style={{
              position: 'absolute',
              transform: `rotate(${b3RingRot}deg)`,
            }}
          >
            <circle
              cx={460}
              cy={460}
              r={300}
              fill="none"
              stroke={b3Invert ? PALETTE.acid : PALETTE.paper}
              strokeWidth={10}
              strokeDasharray={1885}
              strokeDashoffset={b3RingDash}
            />
            <circle
              cx={460}
              cy={460}
              r={360}
              fill="none"
              stroke={b3Invert ? PALETTE.paper : PALETTE.ink}
              strokeWidth={3}
              strokeDasharray="12 24"
              opacity={0.55}
            />
          </svg>

          {/* 3D Perspective Giant "60" */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: `perspective(1100px) rotateX(${interpolate(b3NumPop, [0, 1], [55, 0])}deg) scale(${interpolate(b3NumPop, [0, 1], [2.4, 1])})`,
              opacity: b3NumPop,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 18,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_EN,
                  fontSize: 380,
                  fontWeight: 900,
                  lineHeight: 0.85,
                  letterSpacing: '-0.06em',
                  color: b3Invert ? PALETTE.acid : PALETTE.paper,
                }}
              >
                60
              </span>
              <span
                style={{
                  fontFamily: FONT_EN,
                  fontSize: 88,
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                  color: b3Invert ? PALETTE.paper : PALETTE.obsidian,
                }}
              >
                FPS
              </span>
            </div>

            {b3Invert && (
              <div
                style={{
                  marginTop: 52,
                  padding: '18px 44px',
                  backgroundColor: PALETTE.paper,
                  color: PALETTE.obsidian,
                  fontFamily: FONT_JP,
                  fontSize: 54,
                  fontWeight: 900,
                  letterSpacing: '0.08em',
                  transform: `scale(${b3SubPop})`,
                }}
              >
                秒間60コマの衝撃。
              </div>
            )}
          </div>
        </AbsoluteFill>
      )}

      {/* ================= BEAT 4 (140..204): "Don't Blink" Cuts ================= */}
      {frame >= 140 && frame < 204 && (
        <AbsoluteFill
          style={{
            backgroundColor:
              b4Step === 0
                ? PALETTE.paper
                : b4Step === 1
                  ? PALETTE.obsidian
                  : b4Step === 2
                    ? PALETTE.vermilion
                    : PALETTE.obsidian,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {b4Step === 0 && (
            <div
              style={{
                fontFamily: FONT_JP,
                fontSize: 240,
                fontWeight: 900,
                color: PALETTE.obsidian,
                letterSpacing: '-0.04em',
                transform: `scaleX(${interpolate(b4Punch, [0, 1], [1.9, 1])}) scaleY(${interpolate(b4Punch, [0, 1], [0.65, 1])})`,
              }}
            >
              速い。
            </div>
          )}

          {b4Step === 1 && (
            <>
              {/* Diagonal Acid Slash */}
              <div
                style={{
                  position: 'absolute',
                  width: 1800,
                  height: 22,
                  backgroundColor: PALETTE.acid,
                  transform: `rotate(-24deg) scaleX(${b4Punch})`,
                }}
              />
              <div
                style={{
                  fontFamily: FONT_JP,
                  fontSize: 240,
                  fontWeight: 900,
                  color: PALETTE.acid,
                  letterSpacing: '-0.04em',
                  transform: `rotate(-6deg) scale(${interpolate(b4Punch, [0, 1], [0.5, 1.05])})`,
                }}
              >
                鋭い。
              </div>
            </>
          )}

          {b4Step === 2 && (
            <div
              style={{
                overflow: 'hidden',
                padding: '20px 40px',
                borderTop: `8px solid ${PALETTE.paper}`,
                borderBottom: `8px solid ${PALETTE.paper}`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_JP,
                  fontSize: 210,
                  fontWeight: 900,
                  color: PALETTE.paper,
                  letterSpacing: '0.02em',
                  transform: `translateY(${interpolate(b4Punch, [0, 1], [220, 0])}px)`,
                }}
              >
                美しい。
              </div>
            </div>
          )}

          {b4Step === 3 && (
            <div
              style={{
                textAlign: 'center',
                transform: `scale(${interpolate(b4Local, [0, 16], [0.75, 1.38])})`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_JP,
                  fontSize: 120,
                  fontWeight: 900,
                  color: PALETTE.paper,
                  lineHeight: 1.2,
                }}
              >
                動きが、
              </div>
              <div
                style={{
                  fontFamily: FONT_JP,
                  fontSize: 132,
                  fontWeight: 900,
                  color: 'transparent',
                  WebkitTextStroke: `4px ${PALETTE.acid}`,
                  lineHeight: 1.2,
                }}
              >
                言葉を超える。
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================= BEAT 5 (204..276): Swiss Poster + Zoom Match-Cut ================= */}
      {frame >= 204 && frame < 276 && (
        <AbsoluteFill style={{ backgroundColor: PALETTE.obsidian }}>
          {/* Rotating Square Wipe into Editorial Paper */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: 1100,
              height: 1100,
              marginLeft: -550,
              marginTop: -550,
              backgroundColor: PALETTE.paper,
              transform: `rotate(45deg) scale(${b5SquareScale})`,
            }}
          />

          {/* Poster Content */}
          <AbsoluteFill
            style={{
              padding: '220px 84px',
              justifyContent: 'space-between',
            }}
          >
            {/* Top Editorial Meta */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                borderBottom: `4px solid ${PALETTE.ink}`,
                paddingBottom: 24,
                fontFamily: FONT_EN,
                fontSize: 28,
                fontWeight: 900,
                color: PALETTE.ink,
                letterSpacing: '0.12em',
              }}
            >
              <span>EDITORIAL KINETICS</span>
              <span>00 CREDITS</span>
            </div>

            {/* Center Asymmetric Typography */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div style={{ overflow: 'hidden' }}>
                <div
                  style={{
                    fontFamily: FONT_JP,
                    fontSize: 176,
                    fontWeight: 900,
                    color: PALETTE.ink,
                    lineHeight: 1.05,
                    letterSpacing: '-0.04em',
                    transform: `translateX(${interpolate(b5Line1, [0, 1], [-420, 0])}px)`,
                  }}
                >
                  文字が、
                </div>
              </div>

              <div style={{ position: 'relative', alignSelf: 'flex-end' }}>
                <div
                  style={{
                    position: 'absolute',
                    inset: '-16px -44px',
                    backgroundColor: PALETTE.vermilion,
                    transformOrigin: 'left center',
                    transform: `scaleX(${b5PillW})`,
                  }}
                />
                <div
                  style={{
                    position: 'relative',
                    fontFamily: FONT_JP,
                    fontSize: 192,
                    fontWeight: 900,
                    color: PALETTE.paper,
                    lineHeight: 1.05,
                    letterSpacing: '-0.04em',
                    opacity: b5Line2,
                    transform: `translateY(${interpolate(b5Line2, [0, 1], [60, 0])}px)`,
                  }}
                >
                  踊る。
                </div>
              </div>

              {/* Dynamic SVG Motion Curve */}
              <svg width={912} height={180} viewBox="0 0 912 180" style={{ marginTop: 20 }}>
                <path
                  d="M 20 30 C 260 30, 320 150, 680 150 L 860 150"
                  fill="none"
                  stroke={PALETTE.ink}
                  strokeWidth={8}
                  strokeDasharray={600}
                  strokeDashoffset={b5PathDraw}
                />
                <polygon
                  points="852,130 896,150 852,170"
                  fill={PALETTE.ink}
                  opacity={b5f > 44 ? 1 : 0}
                />
              </svg>
            </div>

            {/* Bottom Emblem whose center dot zooms into Beat 6 match-cut */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: FONT_JP,
                  fontSize: 38,
                  fontWeight: 800,
                  color: PALETTE.ink,
                }}
              >
                コードだけで、CM品質。
              </div>

              <div
                style={{
                  width: 140,
                  height: 140,
                  borderRadius: '50%',
                  backgroundColor: PALETTE.obsidian,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${b5ZoomMatch})`,
                  zIndex: 50,
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    backgroundColor: PALETTE.vermilion,
                    opacity: interpolate(b5f, [58, 66], [1, 0], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    }),
                  }}
                />
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ================= BEAT 6 (276..360): Studio End-Card ================= */}
      {frame >= 276 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.obsidian,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* Animated Precision Perimeter Border */}
          <svg
            width={1080}
            height={1920}
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            <rect
              x={44}
              y={44}
              width={992}
              height={1832}
              rx={0}
              fill="none"
              stroke={PALETTE.paper}
              strokeWidth={4}
              strokeDasharray={5680}
              strokeDashoffset={b6BorderDash}
              opacity={0.35}
            />
          </svg>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '0 72px',
            }}
          >
            <div style={{ overflow: 'hidden' }}>
              <div
                style={{
                  fontFamily: FONT_EN,
                  fontSize: 164,
                  fontWeight: 900,
                  color: PALETTE.paper,
                  letterSpacing: '-0.04em',
                  lineHeight: 0.95,
                  transform: `translateY(${interpolate(b6Title1, [0, 1], [170, 0])}px)`,
                }}
              >
                MOTION
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 12,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  fontFamily: FONT_EN,
                  fontSize: 124,
                  fontWeight: 900,
                  color: PALETTE.acid,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.05,
                  transform: `translateY(${interpolate(b6Title2, [0, 1], [150, 0])}px)`,
                }}
              >
                REDEFINED
              </div>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  backgroundColor: PALETTE.vermilion,
                  transform: `scale(${b6Title2 * b6DotPulse})`,
                }}
              />
            </div>

            <div
              style={{
                marginTop: 56,
                padding: '16px 36px',
                border: `2px solid rgba(244, 242, 236, 0.32)`,
                color: PALETTE.paper,
                fontFamily: FONT_JP,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: '0.1em',
                opacity: b6Sub,
                transform: `translateY(${interpolate(b6Sub, [0, 1], [28, 0])}px)`,
              }}
            >
              REMOTION STUDIO ・ 60FPS / 0 CREDITS
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Persistent Studio HUD & Subtle Film Grain */}
      <StudioHUD frame={frame} dark={isDarkHUD} />
      <GrainOverlay frame={frame} />
    </AbsoluteFill>
  );
};
