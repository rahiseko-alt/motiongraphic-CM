import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence } from 'remotion';
import { COLORS, MEDIA } from '../assets/assets';
import { EditorialCaption, EditorialShutterIn } from '../components/EditorialChrome';

/**
 * Scene 02 (1.8s - 5.9s / 246f): Live-Action Real Lip-Sync
 */
export const Scene02Live: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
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

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, transparent 58%, rgba(11,11,13,0.72) 100%)',
          pointerEvents: 'none',
        }}
      />

      <EditorialCaption
        phrases={[
          { text: '編集ひとつで、', startFrame: 10, endFrame: 76 },
          { text: '最後まで、', startFrame: 76, endFrame: 146 },
          { text: '見たくなる', startFrame: 146, endFrame: 244, highlight: true },
        ]}
        bottom={350}
        fontSize={68}
      />

      <EditorialShutterIn duration={18} direction="left" />

      <Sequence from={146} durationInFrames={14}>
        <Audio src={MEDIA.sfxPop} volume={0.45} />
      </Sequence>
    </AbsoluteFill>
  );
};
