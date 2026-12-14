import React from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { type SectorId } from '../../types/universe';
import './Stages.css';

interface AboutStageProps {
  onNavigateSector: (id: SectorId) => void;
}

export const AboutStage: React.FC<AboutStageProps> = ({ onNavigateSector }) => {
  const { about, personal } = portfolioData;
  return (
    <article className="panel">
      <h2>{about.heading}</h2>
      {about.paragraphs.map(text => <p key={text}>{text}</p>)}
      <h3>Focus areas</h3>
      <ul>{about.focusAreas.map(area => <li key={area}>{area}</li>)}</ul>
      <dl className="metrics">
        {about.stats.map(stat => (
          <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>
        ))}
      </dl>
      <div className="actions">
        <button className="forward" onClick={() => onNavigateSector('skills')}>View skills <ArrowRight /></button>
        {personal.resumeUrl && <a className="secondary" href={personal.resumeUrl} download>Download resume</a>}
      </div>
    </article>
  );
};
