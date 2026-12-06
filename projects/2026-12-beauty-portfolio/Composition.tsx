import React from 'react';
import { Composition, Folder } from 'remotion';
import { BeautyPortfolio45s } from './scenes/BeautyPortfolio45s';

export const BeautyPortfolioCompositions: React.FC = () => {
  return (
    <Folder name="2026-12-beauty-portfolio">
      <Composition
        id="BeautyPortfolio-45s"
        component={BeautyPortfolio45s}
        durationInFrames={2700}
        fps={60}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
