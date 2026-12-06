import React from 'react';
import './shared/styles/global.css';
import { StarterTemplateCompositions } from '../projects/_starter-template/Composition';
import { NovaOSCompositions } from '../projects/2026-11-nova-os/Composition';
import { MeiJikoshokaiCompositions } from '../projects/2026-12-mei-jikoshokai/Composition';
import { FlowPracticeCompositions } from '../projects/2026-12-flow-practice/Composition';
import { BeautyPortfolioCompositions } from '../projects/2026-12-beauty-portfolio/Composition';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <StarterTemplateCompositions />
      <NovaOSCompositions />
      <MeiJikoshokaiCompositions />
      <FlowPracticeCompositions />
      <BeautyPortfolioCompositions />
    </>
  );
};
