import React from 'react';
import { AbsoluteFill, Audio, Composition, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { MEDIA, TIMELINE } from './assets/assets';
import { TimelineProgress } from './components/EditorialChrome';
import { Scene01Hook } from './scenes/Scene01Hook';
import { Scene02Live } from './scenes/Scene02Live';
import { Scene03Anime } from './scenes/Scene03Anime';
import { Scene04Clay } from './scenes/Scene04Clay';
import { Scene05Serum } from './scenes/Scene05Serum';
import { Scene06ColorGrade } from './scenes/Scene06ColorGrade';
import { Scene07RapidMontage } from './scenes/Scene07RapidMontage';
import { Scene08CTA } from './scenes/Scene08CTA';

const TOTAL_FRAMES = 2700;

/**
 * Computes smooth BGM ducking envelope:
 * - Full groove (0.42) during Hook, Beauty CM, Color Grade, Rapid Montage
 * - Smoothly ducked (0.12) during speaking lip-sync scenes (02, 03, 04, 08)
 */
const useDuckedBgmVolume = (frame: number): number => {
  const speechRanges: Array<[number, number]> = [
    [TIMELINE.scene02.start, TIMELINE.scene02.start + TIMELINE.scene02.duration],
    [TIMELINE.scene03.start, TIMELINE.scene03.start + TIMELINE.scene03.duration],
    [TIMELINE.scene04.start, TIMELINE.scene04.start + TIMELINE.scene04.duration],
    [TIMELINE.scene08.start, TIMELINE.scene08.start + TIMELINE.scene08.duration - 24],
  ];

  const RAMP = 10;
  let duck = 0;
  for (const [s, e] of speechRanges) {
    if (frame >= s - RAMP && frame <= e + RAMP) {
      const fadeIn = interpolate(frame, [s - RAMP, s + 4], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const fadeOut = interpolate(frame, [e - 4, e + RAMP], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      duck = Math.max(duck, Math.min(fadeIn, fadeOut));
    }
  }
  return interpolate(duck, [0, 1], [0.42, 0.12]);
};

export const Portfolio45sFull: React.FC = () => {
  const frame = useCurrentFrame();
  const bgmVol = useDuckedBgmVolume(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0B0D' }}>
      <Audio src={MEDIA.bgm} volume={bgmVol} />

      <Sequence from={TIMELINE.scene01.start} durationInFrames={TIMELINE.scene01.duration}>
        <Scene01Hook />
      </Sequence>
      <Sequence from={TIMELINE.scene02.start} durationInFrames={TIMELINE.scene02.duration}>
        <Scene02Live />
      </Sequence>
      <Sequence from={TIMELINE.scene03.start} durationInFrames={TIMELINE.scene03.duration}>
        <Scene03Anime />
      </Sequence>
      <Sequence from={TIMELINE.scene04.start} durationInFrames={TIMELINE.scene04.duration}>
        <Scene04Clay />
      </Sequence>
      <Sequence from={TIMELINE.scene05.start} durationInFrames={TIMELINE.scene05.duration}>
        <Scene05Serum />
      </Sequence>
      <Sequence from={TIMELINE.scene06.start} durationInFrames={TIMELINE.scene06.duration}>
        <Scene06ColorGrade />
      </Sequence>
      <Sequence from={TIMELINE.scene07.start} durationInFrames={TIMELINE.scene07.duration}>
        <Scene07RapidMontage />
      </Sequence>
      <Sequence from={TIMELINE.scene08.start} durationInFrames={TIMELINE.scene08.duration}>
        <Scene08CTA />
      </Sequence>

      <TimelineProgress globalFrame={frame} totalFrames={TOTAL_FRAMES} />
    </AbsoluteFill>
  );
};

export const Portfolio45sCompositions: React.FC = () => {
  return (
    <>
      <Composition
        id="Portfolio45s-Full"
        component={Portfolio45sFull}
        durationInFrames={TOTAL_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="Portfolio45s-Scene01"
        component={Scene01Hook}
        durationInFrames={TIMELINE.scene01.duration}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="Portfolio45s-Scene02"
        component={Scene02Live}
        durationInFrames={TIMELINE.scene02.duration}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="Portfolio45s-Scene03"
        component={Scene03Anime}
        durationInFrames={TIMELINE.scene03.duration}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="Portfolio45s-Scene04"
        component={Scene04Clay}
        durationInFrames={TIMELINE.scene04.duration}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="Portfolio45s-Scene05"
        component={Scene05Serum}
        durationInFrames={TIMELINE.scene05.duration}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="Portfolio45s-Scene06"
        component={Scene06ColorGrade}
        durationInFrames={TIMELINE.scene06.duration}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="Portfolio45s-Scene07"
        component={Scene07RapidMontage}
        durationInFrames={TIMELINE.scene07.duration}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="Portfolio45s-Scene08"
        component={Scene08CTA}
        durationInFrames={TIMELINE.scene08.duration}
        fps={60}
        width={1080}
        height={1920}
      />
    </>
  );
};
