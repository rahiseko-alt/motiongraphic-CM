import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence } from 'remotion';
import { COLORS, MEDIA, TIMELINE } from '../assets/assets';
import { WhipZoomCamera } from '../components/EditorialChrome';
import { VarietyTelopShowcase } from '../components/VarietyTelops';

/**
 * Scene 03 (Anime): 3 distinct TV variety telops + matching effects (ゴッドタン型+キラキラ / ポップピンク外フチ / 赤金決め+サンバースト)
 */
export const Scene03Anime: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <WhipZoomCamera durationInFrames={TIMELINE.scene03.duration} baseScale={1} baseY={0}>
        <OffthreadVideo
          src={MEDIA.clipAnime}
          startFrom={50}
          volume={1.35}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.06) saturate(1.08)',
          }}
        />
      </WhipZoomCamera>

      <VarietyTelopShowcase
        phrases={[
          { text: '絵の世界も、', startFrame: 10, endFrame: 78, style: 'godtan_sparkle' },
          { text: '動きと声で、', startFrame: 78, endFrame: 158, style: 'pop_pink_music' },
          { text: '生きてくる！', startFrame: 158, endFrame: 244, style: 'variety_sunburst' },
        ]}
        bottom={270}
      />

      <Sequence from={158} durationInFrames={14}>
        <Audio src={MEDIA.sfxPop} volume={0.42} />
      </Sequence>
    </AbsoluteFill>
  );
};
