import React from 'react';
import { Audio, Composition, Folder, Series } from 'remotion';
import bgmAudio from './assets/bgm.wav';
import { Scene01KineticOpener } from './scenes/Scene01KineticOpener';
import { Scene02FeatureBento } from './scenes/Scene02FeatureBento';
import { Scene03HeroFinale } from './scenes/Scene03HeroFinale';

const Scene01WithAudio: React.FC = () => (
  <>
    <Audio src={bgmAudio} startFrom={0} endAt={300} />
    <Scene01KineticOpener />
  </>
);

const Scene02WithAudio: React.FC = () => (
  <>
    <Audio src={bgmAudio} startFrom={300} endAt={600} />
    <Scene02FeatureBento globalFrameOffset={300} />
  </>
);

const Scene03WithAudio: React.FC = () => (
  <>
    <Audio src={bgmAudio} startFrom={600} endAt={900} />
    <Scene03HeroFinale globalFrameOffset={600} />
  </>
);

const NovaOSFull: React.FC = () => (
  <>
    <Audio src={bgmAudio} />
    <Series>
      <Series.Sequence durationInFrames={300}>
        <Scene01KineticOpener />
      </Series.Sequence>
      <Series.Sequence durationInFrames={300}>
        <Scene02FeatureBento globalFrameOffset={300} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={300}>
        <Scene03HeroFinale globalFrameOffset={600} />
      </Series.Sequence>
    </Series>
  </>
);

export const NovaOSCompositions: React.FC = () => {
  return (
    <Folder name="2026-11-nova-os">
      <Composition
        id="NovaOS-Full"
        component={NovaOSFull}
        durationInFrames={900}
        fps={60}
        width={1920}
        height={1080}
      />
      <Composition
        id="NovaOS-Scene01"
        component={Scene01WithAudio}
        durationInFrames={300}
        fps={60}
        width={1920}
        height={1080}
      />
      <Composition
        id="NovaOS-Scene02"
        component={Scene02WithAudio}
        durationInFrames={300}
        fps={60}
        width={1920}
        height={1080}
      />
      <Composition
        id="NovaOS-Scene03"
        component={Scene03WithAudio}
        durationInFrames={300}
        fps={60}
        width={1920}
        height={1080}
      />
    </Folder>
  );
};
