import React from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { type SectorId } from '../../types/universe';
import './Stages.css';

interface ExperienceStageProps {
  onNavigateSector: (id: SectorId) => void;
}

export const ExperienceStage: React.FC<ExperienceStageProps> = ({ onNavigateSector }) => {
  return (
    <article className="panel">
      <h2>Experience</h2>
      {portfolioData.experience.map(job => (
        <div key={job.id}>
          <h3>{job.role}</h3>
          <p>{job.company}</p>
          <p className="meta">{job.dateLabel} · Full-time</p>
          <p>{job.summary}</p>
          <ul>{job.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      ))}
      <button className="forward" onClick={() => onNavigateSector('education')}>Education <ArrowRight /></button>
    </article>
  );
};
