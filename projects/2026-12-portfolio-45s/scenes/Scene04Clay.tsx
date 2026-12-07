import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, MEDIA, PORTFOLIO_AUDIO_ANALYSIS, TIMELINE } from '../assets/assets';
import { EASE_OUT_EXPO, EditorialCaption, WhipZoomCamera } from '../components/EditorialChrome';
import { useBeatSync } from '../../../src/shared/motion/useBeatSync';

/**
 * Scene 04 (11.3s - 15.4s / 246f): Original 3D Clay Character Real Lip-Sync + Dynamic Reframe
 */
export const Scene04Clay: React.FC = () => {
  const frame = useCurrentFrame();
  const { beatPulse } = useBeatSync(PORTFOLIO_AUDIO_ANALYSIS);

  const punchScale =
    frame < 86
      ? interpolate(frame, [0, 86], [1.0, 1.04])
      : frame < 158
        ? interpolate(frame, [86, 96], [1.04, 1.14], {
            easing: EASE_OUT_EXPO,
            extrapolateRight: 'clamp',
          })
        : interpolate(frame, [158, 170], [1.14, 1.03], {
            easing: EASE_OUT_EXPO,
            extrapolateRight: 'clamp',
          });

  const punchY = frame >= 86 && frame < 158 ? 28 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
      <WhipZoomCamera
        durationInFrames={TIMELINE.scene04.duration}
        baseScale={punchScale + beatPulse * 0.01}
        baseY={punchY}
      >
        <OffthreadVideo
          src={MEDIA.clipClay}
          startFrom={28}
          volume={1.4}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.06) saturate(1.05)',
          }}
        />
      </WhipZoomCamera>

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, transparent 58%, rgba(11,11,13,0.74) 100%)',
          pointerEvents: 'none',
        }}
      />

      <EditorialCaption
        phrases={[
          { text: '立体の質感も、', startFrame: 8, endFrame: 86 },
          { text: 'テンポ良く、', startFrame: 86, endFrame: 158 },
          { text: '繋ぎます', startFrame: 158, endFrame: 238, highlight: true },
        ]}
        bottom={360}
        fontSize={68}
        beatPulse={beatPulse}
      />

      <Sequence from={0} durationInFrames={16}>
        <Audio src={MEDIA.sfxWhoosh} volume={0.58} />
      </Sequence>
      <Sequence from={158} durationInFrames={14}>
        <Audio src={MEDIA.sfxPop} volume={0.45} />
      </Sequence>
    </AbsoluteFill>
  );
};
