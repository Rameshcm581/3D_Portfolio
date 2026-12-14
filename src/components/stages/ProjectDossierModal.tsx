import React, { useEffect, useRef } from 'react';
import { X, ExternalLink, ArrowLeft } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';
import type { Project } from '../../data/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import './Stages.css';

interface ProjectDossierModalProps {
  project: Project;
  onClose: () => void;
}

export const ProjectDossierModal: React.FC<ProjectDossierModalProps> = ({ project, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
      dialog.close();
      onClose();
    }
  };

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="dossier-dialog"
      aria-labelledby="dossier-title"
      onCancel={onClose}
      onClick={handleBackdropClick}
    >
      <button className="dossier-close-btn" onClick={handleClose} aria-label="Close case study" autoFocus><X /></button>
      <p className="meta">{project.category}</p>
      <h2 id="dossier-title">{project.title}</h2>
      <p>{project.tagline}</p>
      <h3>Problem</h3>
      <p>{project.problem}</p>
      <h3>Solution</h3>
      <p>{project.solution}</p>
      <h3>System flow</h3>
      <ArchitectureDiagram projectId={project.id} />
      <h3>Key details</h3>
      <ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
      <h3>Technology</h3>
      <p>{project.techStack.join(' · ')}</p>
      <div className="actions">
        <button className="secondary" onClick={handleClose}><ArrowLeft /> Back to projects</button>
        {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><GithubIcon /> GitHub</a>}
        {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink /></a>}
      </div>
    </dialog>
  );
};
