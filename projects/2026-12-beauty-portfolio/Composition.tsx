import React from 'react';
import { Composition } from 'remotion';
import { BeautyPortfolio45s } from './BeautyPortfolio45s';

export const BeautyPortfolioCompositions: React.FC = () => {
  return (
    <Composition
      id="BeautyPortfolio-45s"
      component={BeautyPortfolio45s}
      durationInFrames={2700}
      fps={60}
      width={1080}
      height={1920}
    />
  );
};
