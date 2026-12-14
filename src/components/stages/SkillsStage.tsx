import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SKILL_DOMAINS } from '../../data/universeData';
import { type SectorId } from '../../types/universe';
import './Stages.css';

interface SkillsStageProps {
  selectedDomain: string | null;
  onSelectDomain: (id: string) => void;
  onNavigateSector: (id: SectorId) => void;
}

export const SkillsStage: React.FC<SkillsStageProps> = ({
  selectedDomain,
  onSelectDomain,
  onNavigateSector,
}) => {
  const active = SKILL_DOMAINS.find(domain => domain.id === selectedDomain) ?? SKILL_DOMAINS[0];
  return (
    <article className="panel">
      <h2>Skills</h2>
      <div className="domains" role="group" aria-label="Skill areas">
        {SKILL_DOMAINS.map(domain => (
          <button key={domain.id} aria-pressed={active.id === domain.id} onClick={() => onSelectDomain(domain.id)}>
            {domain.title}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h3 id="skills-domain-title">{active.title}</h3>
        <ul className="skills-list">{active.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
      </div>
      <button className="forward" onClick={() => onNavigateSector('projects')}>View projects <ArrowRight /></button>
    </article>
  );
};
