import React from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { type SectorId } from '../../types/universe';
import './Stages.css';

interface HeroStageProps {
  onNavigateSector: (id: SectorId) => void;
}

export const HeroStage: React.FC<HeroStageProps> = ({ onNavigateSector }) => {
  const { hero, personal } = portfolioData;
  return (
    <div className="hero-stage-container">
      <p className="meta">{personal.role}</p>
      <h1>{personal.name}</h1>
      <h2>{hero.title}</h2>
      <p className="intro">{hero.description}</p>
      <div className="actions">
        <button className="primary" onClick={() => onNavigateSector('projects')}>
          {hero.primaryCta.label} <ArrowRight />
        </button>
        <button className="secondary" onClick={() => onNavigateSector('contact')}>
          {hero.secondaryCta.label}
        </button>
      </div>
    </div>
  );
};
