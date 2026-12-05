import React from 'react';
import { Composition, Folder, Series } from 'remotion';
import { Scene01Opener } from './scenes/Scene01Opener';
import { Scene02TelopEasing } from './scenes/Scene02TelopEasing';
import { Scene03MaskColor } from './scenes/Scene03MaskColor';
import { Scene05Parallax } from './scenes/Scene05Parallax';
import { SceneServicesCatalog } from './scenes/SceneServicesCatalog';
import { Scene06Closing } from './scenes/Scene06Closing';

const MeiJikoshokaiFull: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={240}>
      <Scene01Opener />
    </Series.Sequence>
    <Series.Sequence durationInFrames={420}>
      <Scene02TelopEasing globalFrameOffset={240} />
    </Series.Sequence>
    <Series.Sequence durationInFrames={360}>
      <Scene03MaskColor />
    </Series.Sequence>
    <Series.Sequence durationInFrames={360}>
      <Scene05Parallax />
    </Series.Sequence>
    <Series.Sequence durationInFrames={540}>
      <SceneServicesCatalog globalFrameOffset={1380} />
    </Series.Sequence>
    <Series.Sequence durationInFrames={240}>
      <Scene06Closing globalFrameOffset={1920} />
    </Series.Sequence>
  </Series>
);

export const MeiJikoshokaiCompositions: React.FC = () => {
  return (
    <Folder name="2026-12-mei-jikoshokai">
      <Composition
        id="MeiJikoshokai-Full"
        component={MeiJikoshokaiFull}
        durationInFrames={2160}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeiJikoshokai-Scene01"
        component={Scene01Opener}
        durationInFrames={240}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeiJikoshokai-Scene02"
        component={() => <Scene02TelopEasing globalFrameOffset={240} />}
        durationInFrames={420}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeiJikoshokai-Scene03"
        component={Scene03MaskColor}
        durationInFrames={360}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeiJikoshokai-Scene05"
        component={Scene05Parallax}
        durationInFrames={360}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeiJikoshokai-Services"
        component={() => <SceneServicesCatalog globalFrameOffset={1380} />}
        durationInFrames={540}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeiJikoshokai-Scene06"
        component={() => <Scene06Closing globalFrameOffset={1920} />}
        durationInFrames={240}
        fps={60}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
