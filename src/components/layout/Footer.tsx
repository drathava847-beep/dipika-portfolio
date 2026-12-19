import { ArrowUp, Code2, ExternalLink, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileData } from '../../data/profile';
import './Footer.css';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <p className="footer-name">{profileData.name}</p>
          <p className="footer-meta">
            {profileData.degree} in {profileData.field} ({profileData.specialization}) ·{' '}
            {profileData.location}
          </p>
          <p className="footer-copy">
            © {new Date().getFullYear()} {profileData.name}. Built with React, TypeScript & Vite.
          </p>
        </div>

        <div className="footer-right">
          <div className="footer-links">
            <Link to="/open-source">Open Source</Link>
            <a href="/#projects">Projects</a>
            <a href="/#contact">Contact</a>
            {profileData.links.github && (
              <a href={profileData.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Code2 size={17} />
              </a>
            )}
            {profileData.links.linkedin && (
              <a href={profileData.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <ExternalLink size={17} />
              </a>
            )}
            {profileData.links.email && (
              <a href={`mailto:${profileData.links.email}`} aria-label="Email">
                <Mail size={17} />
              </a>
            )}
          </div>

          <button type="button" className="btn btn-ghost back-to-top" onClick={scrollToTop}>
            <ArrowUp size={15} />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
