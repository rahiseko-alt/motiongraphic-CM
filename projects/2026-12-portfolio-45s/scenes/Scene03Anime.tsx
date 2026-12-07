import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence } from 'remotion';
import { COLORS, MEDIA } from '../assets/assets';
import { EditorialCaption, EditorialShutterIn } from '../components/EditorialChrome';

/**
 * Scene 03 (5.9s - 10.1s / 252f): Original Anime Girl Real Lip-Sync
 */
export const Scene03Anime: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <OffthreadVideo
        src={MEDIA.clipAnime}
        startFrom={50}
        volume={1.35}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'contrast(1.05) saturate(1.06)',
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
          { text: '絵の世界も、', startFrame: 8, endFrame: 78 },
          { text: '動きと声で、', startFrame: 78, endFrame: 158 },
          { text: '生きてくる', startFrame: 158, endFrame: 250, highlight: true },
        ]}
        bottom={350}
        fontSize={68}
      />

      <EditorialShutterIn duration={18} direction="up" />

      <Sequence from={0} durationInFrames={18}>
        <Audio src={MEDIA.sfxWhoosh} volume={0.55} />
      </Sequence>
      <Sequence from={158} durationInFrames={14}>
        <Audio src={MEDIA.sfxPop} volume={0.45} />
      </Sequence>
    </AbsoluteFill>
  );
};
