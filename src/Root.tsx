import React from 'react';
import './shared/styles/global.css';
import { StarterTemplateCompositions } from '../projects/_starter-template/Composition';
import { NovaOSCompositions } from '../projects/2026-11-nova-os/Composition';
import { MeiJikoshokaiCompositions } from '../projects/2026-12-mei-jikoshokai/Composition';
import { Portfolio45sCompositions } from '../projects/2026-12-portfolio-45s/Composition';
import { BeautyPortfolioCompositions } from '../projects/2026-12-beauty-portfolio/Composition';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <StarterTemplateCompositions />
      <NovaOSCompositions />
      <MeiJikoshokaiCompositions />
      <Portfolio45sCompositions />
      <BeautyPortfolioCompositions />
    </>
  );
};
