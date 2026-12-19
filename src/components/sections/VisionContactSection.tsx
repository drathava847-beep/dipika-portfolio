import { Code2, Compass, ExternalLink, Mail } from 'lucide-react';
import { profileData } from '../../data/profile';
import { visionAndEntrepreneurship } from '../../data/researchAndJourney';
import './Sections.css';

export function VisionContactSection() {
  const { links } = profileData;

  return (
    <>
      <section id="vision" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Entrepreneurship & Vision</span>
            <h2 className="section-title">Engineering Meets Product Thinking</h2>
            <p className="section-subtitle">
              Combining technical depth with an entrepreneurial mindset to build useful,
              research-informed software products.
            </p>
          </div>

          <div className="three-col-grid" style={{ marginBottom: '28px' }}>
            {visionAndEntrepreneurship.entrepreneurialInterests.map((item) => (
              <div key={item.title} className="card">
                <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{item.description}</p>
              </div>
            ))}
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Compass size={18} style={{ color: 'var(--accent-text)' }} />
              <span className="meta-label" style={{ marginBottom: 0 }}>
                Long-Term Direction
              </span>
            </div>
            <ul className="clean-list">
              {visionAndEntrepreneurship.ambitions.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Contact & Networking</span>
            <h2 className="section-title">Let&apos;s Connect</h2>
            <p className="section-subtitle">
              Open to conversations around open-source collaboration, internships, AI research
              discussions, and early-stage product ideas.
            </p>
          </div>

          <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            {links.email ? (
              <a href={`mailto:${links.email}`} className="btn btn-primary">
                <Mail size={16} />
                {links.email}
              </a>
            ) : (
              <span className="tag">Email: To be added</span>
            )}

            {links.github ? (
              <a href={links.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <Code2 size={16} />
                GitHub
              </a>
            ) : (
              <span className="tag">GitHub: To be added</span>
            )}

            {links.linkedin ? (
              <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <ExternalLink size={16} />
                LinkedIn
              </a>
            ) : (
              <span className="tag">LinkedIn: To be added</span>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
