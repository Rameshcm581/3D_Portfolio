import React from 'react';
import { ArrowRight, Compass, MessageSquare } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { type SectorId } from '../../types/universe';
import './Stages.css';

interface HeroStageProps {
  onNavigateSector: (id: SectorId) => void;
}

export const HeroStage: React.FC<HeroStageProps> = ({ onNavigateSector }) => {
  const { hero, personal, socials } = portfolioData;

  return (
    <section className="hero-stage-container" aria-labelledby="hero-title">
      {/* Eyebrow Identity Pill */}
      <div className="hero-identity-tag">
        <Compass size={14} />
        <span>{personal.role.toUpperCase()}</span>
      </div>

      {/* Main Personal Name */}
      <h1 id="hero-title" className="hero-title-name">
        {personal.name.toUpperCase()}
      </h1>

      {/* Subrole & Specializations */}
      <div className="hero-subrole">
        {hero.eyebrow}
      </div>

      {/* Headline */}
      <h2 className="hero-headline">
        Building systems that <span className="hero-headline-accent">make complex work simpler.</span>
      </h2>

      {/* Supporting Text */}
      <p className="hero-description">
        {hero.description}
      </p>

      {/* Primary Actions: Explore the Universe, Contact Me */}
      <div className="hero-actions">
        <button
          className="hero-btn-primary"
          onClick={() => {
            onNavigateSector('projects');
          }}
        >
          <span>{hero.primaryCta.label.toUpperCase()}</span>
          <ArrowRight size={16} />
        </button>

        <button
          className="hero-btn-secondary"
          onClick={() => {
            onNavigateSector('contact');
          }}
        >
          <MessageSquare size={16} />
          <span>{hero.secondaryCta.label.toUpperCase()}</span>
        </button>
        <a className="hero-btn-secondary" href={socials.find(s => s.platform === 'github')?.url} target="_blank" rel="noopener noreferrer">GitHub</a>
        {personal.resumeUrl && <a className="hero-btn-secondary" href={personal.resumeUrl} download>Download resume</a>}
      </div>

      {/* Core Engineering Tech Badges */}
      <div className="hero-tech-pills" aria-label="Core Technical Stack">
        {hero.techPills.map((tech, idx) => (
          <span
            key={tech}
            className={`hero-tech-tag ${idx < 3 ? 'gold' : idx < 6 ? 'cyan' : ''}`}
          >
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
};
