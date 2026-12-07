import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, MEDIA, PORTFOLIO_AUDIO_ANALYSIS, TIMELINE } from '../assets/assets';
import { EASE_OUT_EXPO, EditorialCaption, WhipZoomCamera } from '../components/EditorialChrome';
import { useBeatSync } from '../../../src/shared/motion/useBeatSync';

/**
 * Scene 02 (3.0s - 7.1s / 246f): Live-Action Real Lip-Sync + Dynamic Editorial Punch-In Reframe
 */
export const Scene02Live: React.FC = () => {
  const frame = useCurrentFrame();
  const { beatPulse } = useBeatSync(PORTFOLIO_AUDIO_ANALYSIS);

  // Dynamic editor punch-in on phrase 2 (f76 -> f146), eased pull-back on phrase 3 (f146 -> f246)
  const punchScale =
    frame < 76
      ? interpolate(frame, [0, 76], [1.0, 1.03])
      : frame < 146
        ? interpolate(frame, [76, 86], [1.03, 1.13], {
            easing: EASE_OUT_EXPO,
            extrapolateRight: 'clamp',
          })
        : interpolate(frame, [146, 158], [1.13, 1.04], {
            easing: EASE_OUT_EXPO,
            extrapolateRight: 'clamp',
          });

  const punchY = frame >= 76 && frame < 146 ? 34 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <WhipZoomCamera
        durationInFrames={TIMELINE.scene02.duration}
        baseScale={punchScale + beatPulse * 0.01}
        baseY={punchY}
      >
        <OffthreadVideo
          src={MEDIA.clipLive}
          startFrom={50}
          volume={1.45}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.07) saturate(1.05)',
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
          { text: '編集ひとつで、', startFrame: 10, endFrame: 76 },
          { text: '最後まで、', startFrame: 76, endFrame: 146 },
          { text: '見たくなる', startFrame: 146, endFrame: 238, highlight: true },
        ]}
        bottom={360}
        fontSize={68}
        beatPulse={beatPulse}
      />

      <Sequence from={0} durationInFrames={16}>
        <Audio src={MEDIA.sfxWhoosh} volume={0.58} />
      </Sequence>
      <Sequence from={146} durationInFrames={14}>
        <Audio src={MEDIA.sfxPop} volume={0.45} />
      </Sequence>
    </AbsoluteFill>
  );
};
