import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { ClipDiagonalReveal, IrisReveal, OpticalSweep, SoftLightDissolve } from './components/OpticalWipe';
import { SvgTelop } from './components/SvgTelop';

const ASSET = (name: string) => staticFile(`projects/2026-12-beauty-portfolio/${name}`);

const FPS = 60;
const BPM = 126;
const BEAT_FRAMES = (60 * FPS) / BPM; // 28.5714f per beat @ 60fps

/**
 * Silky 60fps beat envelope with 3-frame ease-in attack before exponential decay (zero 1f snap!).
 */
const useBeatGlow = (frame: number, intensity = 0.02): number => {
  const localBeat = frame % BEAT_FRAMES;
  const attack = Math.min(1, localBeat / 3);
  const decay = Math.exp(-0.22 * Math.max(0, localBeat - 2));
  return 1.0 + intensity * attack * decay;
};

/**
 * Subtle warm editorial bottom scrim so mobile telops stay razor-sharp
 * without any SaaS cards, rounded boxes, or badges.
 */
const EditorialScrim: React.FC<{ strength?: number }> = ({ strength = 0.6 }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background: `linear-gradient(180deg, rgba(22,16,13,0) 0%, rgba(22,16,13,0) 58%, rgba(22,16,13,${strength}) 100%)`,
    }}
  />
);

/**
 * Act 1 (0–226f, overlaps Act 2 by 16f): Pure Visual Seduction Hook
 * Extreme Macro Serum -> rtl wipe to Anime wind smile -> iris to Clay eyes opening.
 * Final inner Sequence extends to full 226f (zero dead-color flash under Act 2 wipe!).
 */
const Act1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const beatScale = useBeatGlow(frame, 0.02);

  const macroZoom = interpolate(frame, [0, 74], [1.28, 1.12], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#1E1510' }}>
      <Sequence from={0} durationInFrames={86}>
        <AbsoluteFill style={{ transform: `scale(${macroZoom * beatScale})` }}>
          <OffthreadVideo
            src={ASSET('05_serum_motion.mp4')}
            startFrom={30}
            muted
            transparent={false}
            toneMapped={false}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>
        <EditorialScrim strength={0.6} />
        <OpticalSweep durationInFrames={18} tint="#FFE2A8" angleDeg={12} />
        <SvgTelop lines={['一滴の艶が、目を奪う']} variant="gold" entrance="slam" fontSize={78} y={1425} delay={0} durationInFrames={70} />
      </Sequence>

      <Sequence from={70} durationInFrames={86}>
        <ClipDiagonalReveal durationInFrames={14} edgeColor="#FFE3A3" direction="rtl">
          <AbsoluteFill style={{ transform: `scale(${1.05 * beatScale})` }}>
            <OffthreadVideo
              src={ASSET('02_anime_lipsync.mp4')}
              startFrom={0}
              muted
              transparent={false}
              toneMapped={false}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AbsoluteFill>
          <EditorialScrim strength={0.58} />
          <SvgTelop lines={['実写も、アニメも']} variant="sky" entrance="slam" fontSize={78} y={1425} delay={4} durationInFrames={70} />
        </ClipDiagonalReveal>
      </Sequence>

      {/* Extended to 86f (140+86=226) so ZERO dead-color flash occurs under Act 2 wipe */}
      <Sequence from={140} durationInFrames={86}>
        <IrisReveal durationInFrames={14}>
          <AbsoluteFill style={{ transform: `scale(${1.04 * beatScale})` }}>
            <OffthreadVideo
              src={ASSET('03_clay_lipsync.mp4')}
              startFrom={0}
              muted
              transparent={false}
              toneMapped={false}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AbsoluteFill>
          <EditorialScrim strength={0.62} />
          <OpticalSweep durationInFrames={12} tint="#F6D89B" angleDeg={-14} reverse />
          <SvgTelop lines={['指を止める', '美容動画のすべて']} variant="gold" entrance="slam" fontSize={76} y={1425} delay={2} durationInFrames={68} />
        </IrisReveal>
      </Sequence>
    </AbsoluteFill>
  );
};

/**
 * Act 2 (210–480f / 4.50s): Real Live-Action Lip-Sync (genuine Flow speech audio!)
 */
const Act2LiveLipSync: React.FC = () => {
  return (
    <ClipDiagonalReveal durationInFrames={14} edgeColor="#EFA284" direction="ltr">
      <AbsoluteFill style={{ backgroundColor: '#1D1917' }}>
        <OffthreadVideo
          src={ASSET('01_live_creator.mp4')}
          startFrom={75}
          volume={1.0}
          transparent={false}
          toneMapped={false}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <EditorialScrim strength={0.56} />
        <SvgTelop
          lines={['自然な表情と声で', '想いがまっすぐ届く']}
          variant="rose"
          entrance="gentle"
          fontSize={64}
          y={1445}
          delay={10}
          durationInFrames={255}
        />
      </AbsoluteFill>
    </ClipDiagonalReveal>
  );
};

/**
 * Act 3 (480–856f, overlaps Act 4 by 16f): High-Craft Studio Kinetic Edit & Rhythm Showcase
 * - Varied wipe directions (ltr / vertical / rtl)
 * - Luminous layered 126 BPM kinetic beat hero shot (animated counter + beat-synced kinetic bars + soft serum bokeh!)
 * - Final inner Sequence extends to full 88f (288+88=376) -> ZERO dead-color flash under Act 4 wipe!
 */
const Act3YouTubeCraft: React.FC = () => {
  const frame = useCurrentFrame();

  const z1 = interpolate(frame, [0, 72], [1.22, 1.04], { extrapolateRight: 'clamp', easing: Easing.out(Easing.exp) });
  const z2 = interpolate(frame, [72, 144], [1.0, 1.14], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const z4 = interpolate(frame, [216, 288], [1.02, 1.15], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const z5 = interpolate(frame, [288, 376], [1.22, 1.05], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.exp) });

  // Animated 0 -> 126 BPM counter inside Cut 3 (frames 144..230)
  const c3f = Math.max(0, frame - 144);
  const bpmCount = Math.round(
    interpolate(c3f, [0, 26], [64, 126], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    })
  );
  const beatPulse = useBeatGlow(c3f, 0.08);

  return (
    <AbsoluteFill style={{ backgroundColor: '#1D1917' }}>
      {/* Cut 1 (0–86f): Golden Serum Whip-Zoom + Kinetic YouTube Telop */}
      <Sequence from={0} durationInFrames={86}>
        <AbsoluteFill style={{ transform: `scale(${z1})` }}>
          <OffthreadVideo
            src={ASSET('05_serum_motion.mp4')}
            startFrom={80}
            muted
            transparent={false}
            toneMapped={false}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>
        <EditorialScrim strength={0.6} />
        <SvgTelop lines={['感情が動く']} variant="gold" entrance="slam" fontSize={92} y={1340} delay={0} durationInFrames={72} skewDeg={-5} />
        <SvgTelop lines={['キレのあるテロップ演出']} variant="rose" entrance="slam" fontSize={66} y={1455} delay={5} durationInFrames={67} />
      </Sequence>

      {/* Cut 2 (72–158f): Vertical Reveal -> Clean Pre-Glitch Editorial Illustration */}
      <Sequence from={72} durationInFrames={86}>
        <ClipDiagonalReveal durationInFrames={14} edgeColor="#C86D51" direction="vertical">
          <AbsoluteFill style={{ transform: `scale(${z2})` }}>
            <OffthreadVideo
              src={ASSET('04_illust_motion.mp4')}
              startFrom={0}
              muted
              transparent={false}
              toneMapped={false}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AbsoluteFill>
          <EditorialScrim strength={0.54} />
          <SvgTelop lines={['視線を離さないワイプ']} variant="rose" entrance="slam" fontSize={80} y={1425} delay={4} durationInFrames={70} skewDeg={-4} />
        </ClipDiagonalReveal>
      </Sequence>

      {/* Cut 3 (144–230f): Studio Kinetic 126 BPM Hero Shot (luminous amber bokeh + counter + beat-synced equalizer) */}
      <Sequence from={144} durationInFrames={86}>
        <ClipDiagonalReveal durationInFrames={14} edgeColor="#F6D89B" direction="rtl">
          <AbsoluteFill style={{ backgroundColor: '#1E1410' }}>
            <AbsoluteFill style={{ filter: 'blur(18px) brightness(0.42)', transform: 'scale(1.18)' }}>
              <OffthreadVideo
                src={ASSET('05_serum_motion.mp4')}
                startFrom={120}
                muted
                transparent={false}
                toneMapped={false}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </AbsoluteFill>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 50% 45%, rgba(246,204,118,0.28) 0%, rgba(22,13,9,0.78) 76%)',
              }}
            />
            <OpticalSweep durationInFrames={16} tint="#FFE2A0" angleDeg={-12} reverse />

            {/* Beat-synced geometric rhythm equalizer ticks */}
            <div
              style={{
                position: 'absolute',
                top: 720,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-end',
                gap: 14,
                height: 76,
              }}
            >
              {[0.55, 0.85, 1.0, 0.72, 0.94, 0.62, 0.88, 0.5].map((w, idx) => {
                const h = Math.round((24 + 46 * w) * (0.78 + 0.22 * Math.sin(c3f * 0.25 + idx * 0.9)) * beatPulse);
                return (
                  <div
                    key={idx}
                    style={{
                      width: 8,
                      height: Math.min(76, h),
                      borderRadius: 4,
                      background: 'linear-gradient(180deg, #FFF7D6 0%, #D89438 100%)',
                      opacity: 0.88,
                    }}
                  />
                );
              })}
            </div>

            <SvgTelop
              lines={[`${bpmCount} BPM`]}
              variant="gold"
              entrance="slam"
              fontSize={138}
              y={910}
              delay={0}
              durationInFrames={72}
              skewDeg={-5}
            />
            <SvgTelop
              lines={['音ハメ × 緩急コントロール']}
              variant="editorial"
              entrance="mask"
              fontSize={62}
              y={1060}
              delay={6}
              durationInFrames={66}
            />
          </AbsoluteFill>
        </ClipDiagonalReveal>
      </Sequence>

      {/* Cut 4 (216–302f): Diagonal LTR Reveal -> Serum Water Ripple Macro */}
      <Sequence from={216} durationInFrames={86}>
        <ClipDiagonalReveal durationInFrames={14} edgeColor="#F6D89B" direction="ltr">
          <AbsoluteFill style={{ transform: `scale(${z4 * 1.15}) translateY(-4%)` }}>
            <OffthreadVideo
              src={ASSET('05_serum_motion.mp4')}
              startFrom={170}
              muted
              transparent={false}
              toneMapped={false}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AbsoluteFill>
          <EditorialScrim strength={0.58} />
          <SvgTelop lines={['心地よいリズムで魅せる']} variant="gold" entrance="slam" fontSize={78} y={1425} delay={4} durationInFrames={70} />
        </ClipDiagonalReveal>
      </Sequence>

      {/* Cut 5 (288–376f, extended +16f so ZERO dead-color flash under Act 4 wipe!) */}
      <Sequence from={288} durationInFrames={88}>
        <AbsoluteFill style={{ transform: `scale(${z5})` }}>
          <OffthreadVideo
            src={ASSET('01_live_creator.mp4')}
            startFrom={10}
            muted
            transparent={false}
            toneMapped={false}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>
        <EditorialScrim strength={0.6} />
        <OpticalSweep durationInFrames={12} tint="#FFE5B4" angleDeg={14} />
        <SvgTelop lines={['一瞬で、世界観に惹き込む']} variant="rose" entrance="slam" fontSize={74} y={1425} delay={2} durationInFrames={70} skewDeg={-3} />
      </Sequence>
    </AbsoluteFill>
  );
};

/**
 * Act 4 (840–1128f, overlaps Act 5 by 18f): Real 2D Anime Lip-Sync
 * Fast 10-frame audio tail fade-out [264..274] prevents speech bleed into Act 5!
 */
const Act4AnimeLipSync: React.FC = () => {
  const frame = useCurrentFrame();
  const vol = interpolate(frame, [264, 274], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ClipDiagonalReveal durationInFrames={16} edgeColor="#78C6FF" direction="rtl">
      <AbsoluteFill style={{ backgroundColor: '#162436' }}>
        <OffthreadVideo
          src={ASSET('02_anime_lipsync.mp4')}
          startFrom={75}
          volume={vol}
          transparent={false}
          toneMapped={false}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <EditorialScrim strength={0.56} />
        <SvgTelop
          lines={['オリジナル2Dアニメも', '声に合わせて自然に動く']}
          variant="sky"
          entrance="gentle"
          fontSize={64}
          y={1445}
          delay={12}
          durationInFrames={252}
        />
      </AbsoluteFill>
    </ClipDiagonalReveal>
  );
};

/**
 * Act 5 (1110–1366f, overlaps Act 6 by 16f): Real 3D Stop-Motion Clay Lip-Sync
 * Fast 10-frame audio tail fade-out [228..238] prevents speech bleed into Act 6 VO!
 */
const Act5ClayLipSync: React.FC = () => {
  const frame = useCurrentFrame();
  const vol = interpolate(frame, [228, 238], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <IrisReveal durationInFrames={18}>
      <AbsoluteFill style={{ backgroundColor: '#1D2920' }}>
        <OffthreadVideo
          src={ASSET('03_clay_lipsync.mp4')}
          startFrom={60}
          volume={vol}
          transparent={false}
          toneMapped={false}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <EditorialScrim strength={0.56} />
        <SvgTelop
          lines={['温かみのあるクレイ造形も', '表情ゆたかにリップシンク']}
          variant="botanical"
          entrance="gentle"
          fontSize={62}
          y={1445}
          delay={14}
          durationInFrames={220}
        />
      </AbsoluteFill>
    </IrisReveal>
  );
};

/**
 * Act 6 (1350–1726f, overlaps Act 7 by 16f): REAL Moving Editorial Illustration
 * Cut 2 cropped at scale(1.68..1.74) + translate3d(21%, 5%, 0) -> 0px of detached phone visible!
 * Extended to full 271f (105+271=376) -> ZERO dead-color flash under Act 7 wipe!
 */
const Act6MovingIllustration: React.FC = () => {
  const frame = useCurrentFrame();
  const cut2Zoom = interpolate(frame, [105, 376], [1.68, 1.75], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <ClipDiagonalReveal durationInFrames={14} edgeColor="#F2B89A" direction="vertical">
      <AbsoluteFill style={{ backgroundColor: '#FAF4E8' }}>
        <Sequence from={0} durationInFrames={105}>
          <OffthreadVideo
            src={ASSET('04_illust_motion.mp4')}
            startFrom={0}
            muted
            transparent={false}
            toneMapped={false}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>

        <Sequence from={105} durationInFrames={271}>
          <AbsoluteFill
            style={{
              transform: `scale(${cut2Zoom}) translate3d(21%, 5%, 0)`,
              transformOrigin: 'center center',
            }}
          >
            <OffthreadVideo
              src={ASSET('04_illust_motion.mp4')}
              startFrom={175}
              muted
              transparent={false}
              toneMapped={false}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AbsoluteFill>
          <OpticalSweep durationInFrames={12} tint="#FFF2D6" angleDeg={10} />
        </Sequence>

        <EditorialScrim strength={0.54} />
        <SvgTelop
          lines={['イラストに命を吹き込み', '表情も動きも生き生きと']}
          variant="rose"
          entrance="mask"
          fontSize={64}
          y={1445}
          delay={10}
          durationInFrames={342}
        />
      </AbsoluteFill>
    </ClipDiagonalReveal>
  );
};

/**
 * Act 7 (1710–2055f / 5.75s): REAL Luxury Beauty Serum Motion
 * Character-by-character vertical Shippori Mincho reveal in upper-right negative space + clean editorial serif!
 */
const Act7BeautySerum: React.FC = () => {
  const frame = useCurrentFrame();
  const chars = ['艶', '、', '宿', 'る', '一', '滴'];

  return (
    <ClipDiagonalReveal durationInFrames={16} edgeColor="#F6D89B" direction="ltr">
      <AbsoluteFill style={{ backgroundColor: '#231A14' }}>
        <OffthreadVideo
          src={ASSET('05_serum_motion.mp4')}
          startFrom={0}
          muted
          transparent={false}
          toneMapped={false}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <EditorialScrim strength={0.56} />
        <OpticalSweep durationInFrames={20} tint="#F8DCA0" angleDeg={-14} reverse />

        {/* Character-by-character vertical Japanese serif in clean upper-right negative space */}
        <div
          style={{
            position: 'absolute',
            top: 205,
            right: 84,
            writingMode: 'vertical-rl',
            display: 'flex',
            flexDirection: 'row',
            pointerEvents: 'none',
          }}
        >
          {chars.map((ch, i) => {
            const p = interpolate(frame, [14 + i * 5, 32 + i * 5], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            });
            return (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  opacity: p,
                  transform: `translate3d(0, ${((1 - p) * 26).toFixed(1)}px, 0)`,
                  fontFamily: '"Shippori Mincho", "Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", serif',
                  fontSize: 66,
                  fontWeight: 600,
                  letterSpacing: '0.24em',
                  color: '#FFF9F0',
                  textShadow: '0 4px 22px rgba(24, 14, 6, 0.58)',
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>

        <SvgTelop
          lines={['光と質感の揺らぎで', '欲しくなる瞬間をつくる']}
          variant="editorial"
          entrance="mask"
          fontSize={60}
          y={1445}
          delay={22}
          durationInFrames={315}
        />
      </AbsoluteFill>
    </ClipDiagonalReveal>
  );
};

/**
 * Act 8 (2055–2438f, overlaps Act 9 by 18f): True 126 BPM Quantized Accelerating Montage!
 * Exact beat multiples: 86f (3 beats) -> 57f (2 beats) -> 57f (2 beats) -> 57f (2 beats) -> 126f (to cover 18f Act 9 dissolve)
 */
const Act8Montage: React.FC = () => {
  const clips = [
    { from: 0, dur: 86, src: '01_live_creator.mp4', startFrom: 12, label: '実写', variant: 'rose' as const },
    { from: 86, dur: 57, src: '02_anime_lipsync.mp4', startFrom: 300, label: 'アニメ', variant: 'sky' as const },
    { from: 143, dur: 57, src: '03_clay_lipsync.mp4', startFrom: 260, label: 'クレイ', variant: 'botanical' as const },
    { from: 200, dur: 57, src: '04_illust_motion.mp4', startFrom: 0, label: '動くイラスト', variant: 'rose' as const },
    { from: 257, dur: 126, src: '05_serum_motion.mp4', startFrom: 160, label: '美容商材', variant: 'gold' as const },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#1D1917' }}>
      {clips.map((c, idx) => (
        <Sequence key={c.src} from={c.from} durationInFrames={c.dur}>
          <OffthreadVideo
            src={ASSET(c.src)}
            startFrom={c.startFrom}
            muted
            transparent={false}
            toneMapped={false}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <EditorialScrim strength={0.68} />
          <OpticalSweep durationInFrames={10} tint="#F6D89B" angleDeg={idx % 2 === 0 ? 14 : -14} reverse={idx % 2 === 1} />
          <SvgTelop lines={[c.label]} variant={c.variant} entrance="hardcut" fontSize={88} y={1285} delay={0} />
        </Sequence>
      ))}
      <SvgTelop
        lines={['世界観ごと、好きにさせる']}
        variant="gold"
        entrance="mask"
        fontSize={62}
        y={1445}
        delay={4}
        durationInFrames={355}
      />
    </AbsoluteFill>
  );
};

/**
 * Act 9 (2420–2700f / 4.67s): Luxury Editorial CTA with SoftLightDissolve + Slow Living Specular Drift
 */
const Act9CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const mainProg = interpolate(frame, [8, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const subProg = interpolate(frame, [30, 56], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  // Slow living golden specular drift across the final 4 seconds
  const driftX = interpolate(frame, [0, 280], [-140, 160]);

  return (
    <SoftLightDissolve durationInFrames={18}>
      <AbsoluteFill style={{ backgroundColor: '#231A14' }}>
        <AbsoluteFill style={{ filter: 'blur(14px) brightness(0.58)', transform: 'scale(1.12)' }}>
          <OffthreadVideo
            src={ASSET('05_serum_motion.mp4')}
            startFrom={90}
            muted
            transparent={false}
            toneMapped={false}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at ${(50 + driftX * 0.08).toFixed(1)}% 42%, rgba(246,216,155,0.28) 0%, rgba(24,15,11,0.78) 78%)`,
          }}
        />
        <OpticalSweep durationInFrames={26} tint="#FFF4DC" angleDeg={12} />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 88px',
            textAlign: 'center',
          }}
        >
          <div style={{ overflow: 'hidden', padding: '12px 0' }}>
            <div
              style={{
                opacity: mainProg,
                transform: `translate3d(0, ${((1 - mainProg) * 90).toFixed(1)}%, 0)`,
                fontFamily: '"Shippori Mincho", "Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", serif',
                fontSize: 78,
                fontWeight: 700,
                lineHeight: 1.45,
                letterSpacing: `${interpolate(mainProg, [0, 1], [0.22, 0.12]).toFixed(3)}em`,
                color: '#FFF9F2',
                textShadow: '0 4px 28px rgba(18, 10, 6, 0.58)',
              }}
            >
              心に残る
              <br />
              美容動画制作
            </div>
          </div>

          <div style={{ overflow: 'hidden', marginTop: 58, padding: '8px 0' }}>
            <div
              style={{
                opacity: subProg,
                transform: `translate3d(0, ${((1 - subProg) * 100).toFixed(1)}%, 0)`,
                fontFamily: '"Noto Sans JP", "Meiryo", "Hiragino Kaku Gothic ProN", sans-serif',
                fontSize: 42,
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#F6D48B',
                textShadow: '0 2px 16px rgba(18, 10, 6, 0.65)',
              }}
            >
              まずはお気軽にご相談ください
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </SoftLightDissolve>
  );
};

/**
 * Master 45.0-second (2700f @ 60fps) Vertical Beauty-Editor Portfolio Short (Round 3 Final).
 */
export const BeautyPortfolio45s: React.FC = () => {
  const frame = useCurrentFrame();

  const bgmVolume = interpolate(
    frame,
    [
      0, 6, 195, 208,
      210, 220, 465, 476,
      478, 488, 828, 838,
      840, 850, 1098, 1108,
      1110, 1120, 1338, 1348,
      1350, 1360, 1695, 1705,
      1707, 1717, 2042, 2052,
      2054, 2064, 2408, 2418,
      2420, 2430, 2665, 2700,
    ],
    [
      0.24, 0.095, 0.095, 0.22,
      0.08, 0.075, 0.075, 0.18,
      0.095, 0.095, 0.095, 0.2,
      0.08, 0.075, 0.075, 0.18,
      0.08, 0.075, 0.075, 0.2,
      0.095, 0.095, 0.095, 0.2,
      0.11, 0.10, 0.10, 0.24,
      0.12, 0.11, 0.11, 0.22,
      0.11, 0.095, 0.095, 0.0,
    ],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#1D1917' }}>
      <Audio src={ASSET('bgm_126bpm.wav')} volume={bgmVolume} />

      {/* Narrator VO tracks (with J-Cut audio lead-ins) */}
      <Sequence from={6} durationInFrames={204}>
        <Audio src={ASSET('vo_01_hook.wav')} volume={1.0} />
      </Sequence>
      <Sequence from={472} durationInFrames={368}>
        <Audio src={ASSET('vo_02_craft.wav')} volume={1.0} />
      </Sequence>
      <Sequence from={1344} durationInFrames={366}>
        <Audio src={ASSET('vo_03_illust.wav')} volume={1.0} />
      </Sequence>
      <Sequence from={1702} durationInFrames={353}>
        <Audio src={ASSET('vo_04_serum.wav')} volume={1.0} />
      </Sequence>
      <Sequence from={2046} durationInFrames={374}>
        <Audio src={ASSET('vo_05_montage.wav')} volume={1.0} />
      </Sequence>
      <Sequence from={2412} durationInFrames={288}>
        <Audio src={ASSET('vo_06_cta.wav')} volume={1.0} />
      </Sequence>

      {[0, 478, 1708, 2418].map((f) => (
        <Sequence key={`imp-${f}`} from={f} durationInFrames={30}>
          <Audio src={ASSET('sfx_impact.wav')} volume={0.42} />
        </Sequence>
      ))}
      {[208, 550, 622, 838, 1108, 1348, 2053].map((f) => (
        <Sequence key={`wh-${f}`} from={f} durationInFrames={24}>
          <Audio src={ASSET('sfx_whoosh.wav')} volume={0.24} />
        </Sequence>
      ))}

      {/* 9-Act Visual Timeline with complete inner+outer overlap coverage */}
      <Sequence from={0} durationInFrames={226}>
        <Act1Hook />
      </Sequence>
      <Sequence from={210} durationInFrames={270}>
        <Act2LiveLipSync />
      </Sequence>
      <Sequence from={480} durationInFrames={376}>
        <Act3YouTubeCraft />
      </Sequence>
      <Sequence from={840} durationInFrames={288}>
        <Act4AnimeLipSync />
      </Sequence>
      <Sequence from={1110} durationInFrames={256}>
        <Act5ClayLipSync />
      </Sequence>
      <Sequence from={1350} durationInFrames={376}>
        <Act6MovingIllustration />
      </Sequence>
      <Sequence from={1710} durationInFrames={345}>
        <Act7BeautySerum />
      </Sequence>
      <Sequence from={2055} durationInFrames={383}>
        <Act8Montage />
      </Sequence>
      <Sequence from={2420} durationInFrames={280}>
        <Act9CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
