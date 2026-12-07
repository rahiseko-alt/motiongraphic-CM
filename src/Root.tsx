import React from 'react';
import './shared/styles/global.css';
import { StarterTemplateCompositions } from '../projects/_starter-template/Composition';
import { NovaOSCompositions } from '../projects/2026-11-nova-os/Composition';
import { MeiJikoshokaiCompositions } from '../projects/2026-12-mei-jikoshokai/Composition';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <StarterTemplateCompositions />
      <NovaOSCompositions />
      <MeiJikoshokaiCompositions />
    </>
  );
};
