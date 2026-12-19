import { ArrowRight, Code2, ExternalLink, FileText, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileData } from '../../data/profile';
import './HeroSection.css';

export function HeroSection() {
  const { name, headline, heroIntro, college, degree, specialization, location, photoUrl, photoAlt, links, resume } =
    profileData;

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-content reveal">
          <div className="hero-eyebrow">
            <span className="tag tag-accent">
              <Sparkles size={13} />
              {profileData.academicStage}
            </span>
            <span className="hero-location">
              <MapPin size={14} />
              {location}
            </span>
          </div>

          <h1 className="hero-title">{name}</h1>
          <p className="hero-headline">{headline}</p>
          <p className="hero-intro">{heroIntro}</p>

          <div className="hero-meta-strip">
            <div>
              <span className="meta-label">Institution</span>
              <span className="meta-value">{college}</span>
            </div>
            <div>
              <span className="meta-label">Program</span>
              <span className="meta-value">
                {degree} · {specialization}
              </span>
            </div>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore Projects
              <ArrowRight size={16} />
            </a>
            <Link to="/open-source" className="btn btn-secondary">
              Open-Source Journey
            </Link>
            {resume.available && resume.url && (
              <Link to="/resume" className="btn btn-secondary">
                <FileText size={16} />
                Resume
              </Link>
            )}
          </div>

          {(links.github || links.linkedin) && (
            <div className="hero-socials">
              {links.github && (
                <a href={links.github} target="_blank" rel="noreferrer" className="social-pill">
                  <Code2 size={16} />
                  GitHub
                </a>
              )}
              {links.linkedin && (
                <a href={links.linkedin} target="_blank" rel="noreferrer" className="social-pill">
                  <ExternalLink size={16} />
                  LinkedIn
                </a>
              )}
            </div>
          )}
        </div>

        <aside className="hero-visual reveal" aria-label="Profile overview">
          <div className="portrait-frame">
            {photoUrl ? (
              <img src={photoUrl} alt={photoAlt} className="portrait-img" />
            ) : (
              <div className="portrait-placeholder">
                <span className="portrait-monogram">DR</span>
                <span className="portrait-caption">Portrait placeholder · Ready for photo</span>
              </div>
            )}
          </div>

          <div className="focus-card card">
            <span className="meta-label">Current Focus Areas</span>
            <ul className="focus-list">
              <li>First-principles AI & LLM internals</li>
              <li>Open-source & GSoC preparation</li>
              <li>Python, algorithms & web engineering</li>
              <li>Quantitative research & product building</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
