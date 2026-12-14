import React from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { type SectorId } from '../../types/universe';
import './Stages.css';

interface EducationStageProps {
  onNavigateSector: (id: SectorId) => void;
}

export const EducationStage: React.FC<EducationStageProps> = ({ onNavigateSector }) => {
  const { education, certifications, leadership } = portfolioData;
  return (
    <article className="panel">
      <h2>Education</h2>
      {education.map(edu => (
        <div className="record" key={edu.degree}>
          <div>{edu.degree}<p>{edu.institution}</p></div>
          <div className="meta">{edu.startDate}–{edu.endDate} · {edu.honors}</div>
        </div>
      ))}
      <h3>Certifications</h3>
      {certifications.map(cert => (
        <div className="record" key={cert.name}>
          <div>{cert.name}<p>{cert.issuer}</p></div>
          <span className="meta">{cert.issueDate}</span>
        </div>
      ))}
      <h3>Leadership and awards</h3>
      {leadership.map(item => (
        <div className="record" key={item.title}>
          <div>{item.title}{item.organization && <p>{item.organization}</p>}</div>
          <span className="meta">{item.dateLabel}</span>
        </div>
      ))}
      <button className="forward" onClick={() => onNavigateSector('contact')}>Get in touch <ArrowRight /></button>
    </article>
  );
};
