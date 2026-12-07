import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, MEDIA, PORTFOLIO_AUDIO_ANALYSIS, TIMELINE } from '../assets/assets';
import { EASE_OUT_EXPO, EditorialCaption, WhipZoomCamera } from '../components/EditorialChrome';
import { useBeatSync } from '../../../src/shared/motion/useBeatSync';

/**
 * Scene 03 (7.1s - 11.3s / 252f): Original Anime Girl Real Lip-Sync + Dynamic Editorial Punch-In
 */
export const Scene03Anime: React.FC = () => {
  const frame = useCurrentFrame();
  const { beatPulse } = useBeatSync(PORTFOLIO_AUDIO_ANALYSIS);

  const punchScale =
    frame < 78
      ? interpolate(frame, [0, 78], [1.02, 1.05])
      : frame < 158
        ? interpolate(frame, [78, 88], [1.05, 1.15], {
            easing: EASE_OUT_EXPO,
            extrapolateRight: 'clamp',
          })
        : interpolate(frame, [158, 170], [1.15, 1.04], {
            easing: EASE_OUT_EXPO,
            extrapolateRight: 'clamp',
          });

  const punchY = frame >= 78 && frame < 158 ? 42 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <WhipZoomCamera
        durationInFrames={TIMELINE.scene03.duration}
        baseScale={punchScale + beatPulse * 0.01}
        baseY={punchY}
      >
        <OffthreadVideo
          src={MEDIA.clipAnime}
          startFrom={50}
          volume={1.35}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.06) saturate(1.07)',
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
          { text: '絵の世界も、', startFrame: 8, endFrame: 78 },
          { text: '動きと声で、', startFrame: 78, endFrame: 158 },
          { text: '生きてくる', startFrame: 158, endFrame: 244, highlight: true },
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
