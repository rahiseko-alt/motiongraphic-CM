import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence } from 'remotion';
import { COLORS, MEDIA, TIMELINE } from '../assets/assets';
import { WhipZoomCamera } from '../components/EditorialChrome';
import { VarietyTelopShowcase } from '../components/VarietyTelops';

/**
 * Scene 04 (3D Clay): 3 distinct TV variety telops + matching effects (オレンジ座布団+スピード線 / 緑黄2色ポップ / 超特大ツッコミ+紙吹雪&集中線)
 */
export const Scene04Clay: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
      <WhipZoomCamera durationInFrames={TIMELINE.scene04.duration} baseScale={1} baseY={0}>
        <OffthreadVideo
          src={MEDIA.clipClay}
          startFrom={28}
          volume={1.4}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.06) saturate(1.08)',
          }}
        />
      </WhipZoomCamera>

      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, rgba(11,11,13,0) 58%, rgba(11,11,13,0.48) 85%, rgba(11,11,13,0.62) 100%)',
          pointerEvents: 'none',
        }}
      />

      <VarietyTelopShowcase
        phrases={[
          { text: '立体の質感も、', startFrame: 10, endFrame: 86, style: 'info_orange_speed' },
          { text: 'テンポ良く、', startFrame: 86, endFrame: 158, style: 'pop_green_stagger' },
          { text: '繋ぎます！', startFrame: 158, endFrame: 238, style: 'tsukkomi_confetti' },
        ]}
        bottom={270}
      />

      <Sequence from={158} durationInFrames={14}>
        <Audio src={MEDIA.sfxPop} volume={0.42} />
      </Sequence>
    </AbsoluteFill>
  );
};
