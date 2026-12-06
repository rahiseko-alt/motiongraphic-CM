import React from 'react';
import { Composition, Folder } from 'remotion';
import { Scene01LiveAction } from './scenes/Scene01LiveAction';
import { Scene02AnimeGirl } from './scenes/Scene02AnimeGirl';
import { Scene03ClayChar } from './scenes/Scene03ClayChar';
import { Scene04MotionGraphic } from './scenes/Scene04MotionGraphic';
import { Scene05PhotonsTribute } from './scenes/Scene05PhotonsTribute';
import { Scene06Short30s } from './scenes/Scene06Short30s';
import { Scene07DimensionCut } from './scenes/Scene07DimensionCut';

export const FlowPracticeCompositions: React.FC = () => {
  return (
    <Folder name="2026-12-flow-practice">
      <Composition
        id="FlowPractice-01-LiveAction"
        component={Scene01LiveAction}
        durationInFrames={358}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="FlowPractice-02-AnimeGirl"
        component={Scene02AnimeGirl}
        durationInFrames={358}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="FlowPractice-03-ClayChar"
        component={Scene03ClayChar}
        durationInFrames={358}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="FlowPractice-04-MotionGraphic"
        component={Scene04MotionGraphic}
        durationInFrames={360}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="FlowPractice-05-PhotonsTribute"
        component={Scene05PhotonsTribute}
        durationInFrames={600}
        fps={60}
        width={1920}
        height={1080}
      />
      <Composition
        id="FlowPractice-06-Short30s"
        component={Scene06Short30s}
        durationInFrames={1800}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="FlowPractice-07-DimensionCut"
        component={Scene07DimensionCut}
        durationInFrames={900}
        fps={60}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
