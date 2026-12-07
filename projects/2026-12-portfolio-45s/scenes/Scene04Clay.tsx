import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence } from 'remotion';
import { COLORS, MEDIA } from '../assets/assets';
import { EditorialCaption, EditorialShutterIn } from '../components/EditorialChrome';

/**
 * Scene 04 (10.1s - 14.2s / 246f): Original 3D Clay Character Real Lip-Sync
 */
export const Scene04Clay: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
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

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, transparent 58%, rgba(11,11,13,0.72) 100%)',
          pointerEvents: 'none',
        }}
      />

      <EditorialCaption
        phrases={[
          { text: '立体の質感も、', startFrame: 8, endFrame: 86 },
          { text: 'テンポ良く、', startFrame: 86, endFrame: 158 },
          { text: '繋ぎます', startFrame: 158, endFrame: 244, highlight: true },
        ]}
        bottom={350}
        fontSize={68}
      />

      <EditorialShutterIn duration={18} direction="left" />

      <Sequence from={0} durationInFrames={18}>
        <Audio src={MEDIA.sfxWhoosh} volume={0.55} />
      </Sequence>
      <Sequence from={158} durationInFrames={14}>
        <Audio src={MEDIA.sfxPop} volume={0.45} />
      </Sequence>
    </AbsoluteFill>
  );
};
