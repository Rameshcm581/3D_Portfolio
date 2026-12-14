import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';
import { portfolioData } from '../../data/portfolio';
import { type SectorId } from '../../types/universe';
import './Stages.css';

interface ContactStageProps {
  onNavigateSector: (id: SectorId) => void;
}

export const ContactStage: React.FC<ContactStageProps> = ({ onNavigateSector }) => {
  const { personal, socials } = portfolioData;
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copied = copyStatus === 'copied';
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  React.useEffect(() => {
    if (copyStatus === 'idle') return;
    const timer = window.setTimeout(() => setCopyStatus('idle'), 4000);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  };

  const handleDirectSend = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      subject.trim() || 'Software Engineering Project Enquiry'
    )}&body=${encodeURIComponent(message.trim())}`;
    window.location.href = mailtoUrl;
  };

  return (
    <article className="panel">
      <h2>Get in touch</h2>
      <p>Have a question about a project or a workflow you want to automate? Email me directly or start a draft below.</p>
      <div className="mail-row">
        <a href={`mailto:${personal.email}`}>{personal.email}</a>
        <button className="secondary" onClick={handleCopyEmail} title="Copy Email Address" aria-live="polite">
          {copied ? <Check /> : <Copy />} {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div role="status">{copyStatus === 'failed' && 'Copy unavailable. Select the address above to copy it manually.'}</div>
      <form onSubmit={handleDirectSend}>
        <label htmlFor="contact-subject">Subject (optional)</label>
        <input id="contact-subject" maxLength={120} value={subject} onChange={e => setSubject(e.target.value)} />
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" rows={4} required maxLength={1000} value={message}
          onChange={e => {
            const value = e.currentTarget.value;
            e.currentTarget.setCustomValidity(value.trim() ? '' : 'Enter a message.');
            setMessage(value);
          }}
        />
        <p>Your email app will open a draft for you to review and send.</p>
        <button type="submit" className="primary">Open email app <ArrowUpRight /></button>
      </form>
      <div className="socials">
        <a href={socials.find(s => s.platform === 'github')?.url} target="_blank" rel="noopener noreferrer"><GithubIcon /> GitHub</a>
        <a href={socials.find(s => s.platform === 'linkedin')?.url} target="_blank" rel="noopener noreferrer"><LinkedinIcon /> LinkedIn</a>
        <button className="forward" onClick={() => onNavigateSector('core')}>Back to top <ArrowUp /></button>
      </div>
    </article>
  );
};
