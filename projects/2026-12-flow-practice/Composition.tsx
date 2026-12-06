import React from 'react';
import { Composition, Folder } from 'remotion';
import { Scene01LiveAction } from './scenes/Scene01LiveAction';
import { Scene02AnimeGirl } from './scenes/Scene02AnimeGirl';
import { Scene03ClayChar } from './scenes/Scene03ClayChar';
import { Scene04MotionGraphic } from './scenes/Scene04MotionGraphic';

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
    </Folder>
  );
};
