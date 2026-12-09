import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence } from 'remotion';
import { COLORS, MEDIA, TIMELINE } from '../assets/assets';
import { WhipZoomCamera } from '../components/EditorialChrome';
import { VarietyTelopShowcase } from '../components/VarietyTelops';

/**
 * Scene 02 (Live-Action): 3 distinct TV variety telops + matching effects (イッテQ型+グローイン / 水ダウ座布団+スライド / ゴールデン決め+集中線)
 */
export const Scene02Live: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <WhipZoomCamera durationInFrames={TIMELINE.scene02.duration} baseScale={1} baseY={0}>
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

      <VarietyTelopShowcase
        phrases={[
          { text: '編集ひとつで、', keyword: '編集', startFrame: 10, endFrame: 76, style: 'itteq_glow' },
          { text: '最後まで、', startFrame: 76, endFrame: 146, style: 'suidau_slide' },
          { text: '見たくなる！', startFrame: 146, endFrame: 238, style: 'golden_focus' },
        ]}
        bottom={270}
      />

      <Sequence from={146} durationInFrames={14}>
        <Audio src={MEDIA.sfxPop} volume={0.42} />
      </Sequence>
    </AbsoluteFill>
  );
};
