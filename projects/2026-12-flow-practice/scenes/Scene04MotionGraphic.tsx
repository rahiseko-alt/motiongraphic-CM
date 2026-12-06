import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { SPRING_PRESETS } from '../../../src/shared/motion/presets';

const CARDS = [
  { num: '01', label: '企画・構成', sub: 'カット割りを即設計', accent: '#38BDF8', enter: 95 },
  { num: '02', label: 'AI素材生成', sub: 'Omni 1.2 Flash で試作', accent: '#A78BFA', enter: 120 },
  { num: '03', label: '60fps 仕上げ', sub: '文字も音もクリアに', accent: '#34D399', enter: 145 },
];

export const Scene04MotionGraphic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animated mesh background drift (deterministic)
  const orb1X = interpolate(frame, [0, 360], [-140, 220]);
  const orb1Y = interpolate(frame, [0, 360], [-100, 260]);
  const orb2X = interpolate(frame, [0, 360], [260, -180]);
  const orb2Y = interpolate(frame, [0, 360], [320, -140]);

  // Act 1: Kinetic Hero (0..92)
  const act1Out = interpolate(frame, [78, 94], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgeIn = spring({ frame: frame - 4, fps, config: SPRING_PRESETS.snappy });
  const line1In = spring({ frame: frame - 14, fps, config: SPRING_PRESETS.hero });
  const line2In = spring({ frame: frame - 28, fps, config: SPRING_PRESETS.pop });

  // Act 2: 3-Step Kinetic Cards (90..225)
  const act2In = interpolate(frame, [88, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const act2Out = interpolate(frame, [212, 228], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const act2Opacity = Math.min(act2In, act2Out);

  // Act 3: Hero Closing Lockup (224..360)
  const act3In = spring({ frame: frame - 228, fps, config: SPRING_PRESETS.hero });
  const act3SubIn = spring({ frame: frame - 248, fps, config: SPRING_PRESETS.snappy });
  const barWidth = interpolate(frame, [240, 330], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fontStack = '"Noto Sans JP", "Yu Gothic UI", "Segoe UI", sans-serif';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070B14',
        overflow: 'hidden',
        fontFamily: fontStack,
      }}
    >
      {/* Animated Ambient Gradient Orbs */}
      <div
        style={{
          position: 'absolute',
          width: 920,
          height: 920,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(56,189,248,0) 68%)',
          top: 120 + orb1Y,
          left: -120 + orb1X,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 960,
          height: 960,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(167,139,250,0.26) 0%, rgba(167,139,250,0) 68%)',
          bottom: 80 + orb2Y,
          right: -180 + orb2X,
        }}
      />

      {/* Subtle architectural grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.035) 2px, transparent 2px)',
          backgroundSize: '120px 120px',
          opacity: 0.6,
        }}
      />

      {/* ACT 1: Kinetic Opening Typography */}
      {frame < 98 && (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 72px',
            opacity: act1Out,
            transform: `scale(${interpolate(act1Out, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              opacity: badgeIn,
              transform: `translateY(${interpolate(badgeIn, [0, 1], [24, 0])}px)`,
              padding: '16px 36px',
              borderRadius: 999,
              backgroundColor: 'rgba(56, 189, 248, 0.16)',
              border: '2px solid rgba(56, 189, 248, 0.5)',
              color: '#7DD3FC',
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: '0.14em',
              marginBottom: 56,
            }}
          >
            ZERO-CREDIT MOTION
          </div>

          <div style={{ overflow: 'hidden', paddingBottom: 16 }}>
            <div
              style={{
                transform: `translateY(${interpolate(line1In, [0, 1], [140, 0])}px)`,
                opacity: line1In,
                color: '#F8FAFC',
                fontSize: 112,
                fontWeight: 900,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                textAlign: 'center',
              }}
            >
              アイデアを、
            </div>
          </div>

          <div style={{ overflow: 'hidden', paddingBottom: 16 }}>
            <div
              style={{
                transform: `translateY(${interpolate(line2In, [0, 1], [160, 0])}px) scale(${interpolate(line2In, [0, 1], [0.88, 1])})`,
                opacity: line2In,
                background: 'linear-gradient(90deg, #38BDF8 0%, #A78BFA 52%, #34D399 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: 128,
                fontWeight: 900,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                textAlign: 'center',
              }}
            >
              60fps で。
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ACT 2: Kinetic Step Cards */}
      {frame >= 86 && frame < 232 && (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            padding: '0 76px',
            opacity: act2Opacity,
          }}
        >
          <div
            style={{
              color: '#94A3B8',
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: '0.16em',
              marginBottom: 42,
              textAlign: 'center',
            }}
          >
            WORKFLOW PIPELINE
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
            {CARDS.map((card) => {
              const p = spring({
                frame: frame - card.enter,
                fps,
                config: SPRING_PRESETS.pop,
              });
              return (
                <div
                  key={card.num}
                  style={{
                    opacity: p,
                    transform: `translateX(${interpolate(p, [0, 1], [-120, 0])}px) scale(${interpolate(p, [0, 1], [0.92, 1])})`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 36,
                    padding: '44px 48px',
                    borderRadius: 36,
                    backgroundColor: 'rgba(15, 23, 42, 0.78)',
                    border: `3px solid ${card.accent}55`,
                    boxShadow: `0 20px 50px rgba(0, 0, 0, 0.38)`,
                  }}
                >
                  <div
                    style={{
                      minWidth: 112,
                      height: 112,
                      borderRadius: 28,
                      backgroundColor: `${card.accent}22`,
                      border: `3px solid ${card.accent}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: card.accent,
                      fontSize: 46,
                      fontWeight: 900,
                    }}
                  >
                    {card.num}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div
                      style={{
                        color: '#F8FAFC',
                        fontSize: 58,
                        fontWeight: 900,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {card.label}
                    </div>
                    <div
                      style={{
                        color: '#CBD5E1',
                        fontSize: 34,
                        fontWeight: 600,
                      }}
                    >
                      {card.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* ACT 3: Closing Lockup */}
      {frame >= 224 && (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 72px',
          }}
        >
          <div
            style={{
              opacity: act3In,
              transform: `scale(${interpolate(act3In, [0, 1], [0.84, 1])})`,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                color: '#F8FAFC',
                fontSize: 108,
                fontWeight: 900,
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                marginBottom: 28,
              }}
            >
              文字だけで、
              <br />
              ここまで動く。
            </div>
          </div>

          <div
            style={{
              opacity: act3SubIn,
              transform: `translateY(${interpolate(act3SubIn, [0, 1], [30, 0])}px)`,
              color: '#94A3B8',
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: '0.12em',
              marginBottom: 64,
            }}
          >
            REMOTION NATIVE ・ 0 CREDITS
          </div>

          {/* Crisp sweeping progress bar */}
          <div
            style={{
              width: 680,
              height: 16,
              borderRadius: 999,
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${barWidth}%`,
                height: '100%',
                borderRadius: 999,
                background: 'linear-gradient(90deg, #38BDF8 0%, #A78BFA 55%, #34D399 100%)',
              }}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* Bottom corner label */}
      <div
        style={{
          position: 'absolute',
          bottom: 72,
          left: 0,
          right: 0,
          textAlign: 'center',
          color: 'rgba(248, 250, 252, 0.45)',
          fontSize: 26,
          fontWeight: 600,
          letterSpacing: '0.14em',
        }}
      >
        TEST 04 ・ TEXT MOTION GRAPHIC
      </div>
    </AbsoluteFill>
  );
};
