import React from 'react';
import { Composition, Folder } from 'remotion';
import { Scene01Intro } from './scenes/Scene01Intro';

export const StarterTemplateCompositions: React.FC = () => {
  return (
    <Folder name="starter-template">
      <Composition
        id="Starter-Scene01"
        component={Scene01Intro}
        durationInFrames={180}
        fps={60}
        width={1920}
        height={1080}
      />
    </Folder>
  );
};
