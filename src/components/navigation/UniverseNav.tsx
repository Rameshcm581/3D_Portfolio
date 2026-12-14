import React, { useState, useEffect } from 'react';
import { Pause, Play, Menu, X, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SECTORS, type SectorId } from '../../types/universe';
import { portfolioData } from '../../data/portfolio';
import './UniverseNav.css';

interface UniverseNavProps {
  activeSectorId: SectorId;
  onNavigateSector: (id: SectorId) => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export const UniverseNav: React.FC<UniverseNavProps> = ({
  activeSectorId,
  onNavigateSector,
  reducedMotion,
  onToggleReducedMotion,
}) => {
  const { personal, socials } = portfolioData;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Keyboard navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
        document.querySelector<HTMLButtonElement>('.nav-mobile-toggle')?.focus();
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= SECTORS.length) {
        e.preventDefault();
        setMobileMenuOpen(false);
        onNavigateSector(SECTORS[num - 1].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNavigateSector, mobileMenuOpen]);

  return (
    <header className="universe-nav-root" role="banner">
      <nav className="universe-nav-container" aria-label="Main Navigation">
        {/* Brand identity */}
        <a
          href="#core"
          className="nav-brand"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateSector('core');
          }}
          aria-label={personal.name + " home"}
        >
          <img
            src="/images/ramesh-logo-96.webp"
            alt=""
            width={32}
            height={32}
            className="nav-brand-logo"
          />
          {personal.name}
        </a>

        {/* Desktop Destination Links */}
        <ul className="nav-links-track">
          {SECTORS.slice(0, -1).map((sector) => {
            const isActive = sector.id === activeSectorId;
            return (
              <li key={sector.id}>
                <button
                  className={`nav-link-btn ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    onNavigateSector(sector.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {sector.navLabel}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right Utility Actions */}
        <div className="nav-actions">
          <a className="nav-github" href={socials.find(link => link.platform === 'github')?.url} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight />
          </a>
          <button
            className={`nav-icon-btn ${reducedMotion ? 'active' : ''}`}
            onClick={onToggleReducedMotion}
            title={reducedMotion ? 'Enable animation' : 'Reduce motion'}
            aria-label={reducedMotion ? 'Disable Reduced Motion' : 'Enable Reduced Motion'}
          >
            {reducedMotion ? <Play /> : <Pause />}
          </button>

          {/* Contact Direct CTA */}
          <button
            className="nav-cta-btn secondary"
            aria-current={activeSectorId === 'contact' ? 'location' : undefined}
            onClick={() => {
              onNavigateSector('contact');
            }}
          >
            Contact
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="nav-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuOpen ? "mobile-navigation" : undefined}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="nav-mobile-menu" aria-label="Sections" role="navigation" id="mobile-navigation">
          {SECTORS.map((sector) => {
            const isActive = sector.id === activeSectorId;
            return (
              <button
                key={sector.id}
                aria-current={isActive ? "location" : undefined}
                className={`nav-mobile-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  onNavigateSector(sector.id);
                  setMobileMenuOpen(false);
                }}
              >
                <span>{sector.navLabel}</span>
                <ArrowRight size={14} />
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
