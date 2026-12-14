import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EXHIBITION_PROJECTS } from '../../data/universeData';
import { type SectorId } from '../../types/universe';
import { scrollStore } from '../universe/scrollStore';
import './Stages.css';

interface ProjectsStageProps {
  selectedProjectId: string | null;
  onSelectProject: (id: string) => void;
  onNavigateSector: (id: SectorId) => void;
}

function highlight(index: number) {
  scrollStore.lastInput = performance.now();
  scrollStore.highlightProject = index;
}

export const ProjectsStage: React.FC<ProjectsStageProps> = ({
  selectedProjectId,
  onSelectProject,
  onNavigateSector,
}) => {
  return (
    <div className="project-index">
      <div className="project-header">
        <h2>Selected projects</h2>
        <button className="forward" onClick={() => onNavigateSector('experience')}>Experience <ArrowRight /></button>
      </div>
      <div className="project-grid">
        {EXHIBITION_PROJECTS.map((project, index) => (
          <button
            key={project.id}
            className="project-dock-card"
            aria-haspopup="dialog"
            aria-expanded={selectedProjectId === project.id}
            onMouseEnter={() => highlight(index)}
            onMouseLeave={() => highlight(-1)}
            onFocus={() => highlight(index)}
            onBlur={() => highlight(-1)}
            onClick={() => onSelectProject(project.id)}
          >
            <span className="project-name">{project.shortTitle} <ArrowUpRight /></span>
            <span>{project.category}</span>
            <span className="meta">{project.techStack.slice(0, 3).join(' · ')}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
