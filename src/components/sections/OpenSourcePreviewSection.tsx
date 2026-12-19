import { ArrowRight, ExternalLink, GitPullRequest } from 'lucide-react';
import { Link } from 'react-router-dom';
import { openSourceIntro, openSourceOrgsData, pullRequestsData } from '../../data/openSource';
import './Sections.css';

export function OpenSourcePreviewSection() {
  const visibleOrgs = openSourceOrgsData.filter((o) => o.visible);
  const visiblePRs = pullRequestsData.filter((pr) => pr.visible);

  return (
    <section id="open-source" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Open Source & GSoC</span>
          <h2 className="section-title">{openSourceIntro.title}</h2>
          <p className="section-subtitle">{openSourceIntro.description}</p>
        </div>

        <div className="two-col-grid" style={{ marginBottom: '28px' }}>
          {visibleOrgs.map((org) => (
            <article key={org.id} className="card">
              <div className="timeline-header">
                <h3 style={{ fontSize: '1.2rem' }}>{org.name}</h3>
                <span className="tag tag-accent">{org.status}</span>
              </div>
              <p style={{ fontSize: '0.92rem', marginBottom: '10px' }}>{org.description}</p>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {org.involvement}
              </p>
              <div className="tag-row" style={{ marginBottom: '16px' }}>
                {org.technologies.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={org.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
                style={{ paddingLeft: 0 }}
              >
                Visit Organization <ExternalLink size={14} />
              </a>
            </article>
          ))}
        </div>

        <div
          className="card"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <GitPullRequest size={20} style={{ color: 'var(--accent-text)' }} />
            <div>
              <h3 style={{ fontSize: '1.05rem' }}>
                Pull Requests & GSoC Preparation ({visiblePRs.length} published)
              </h3>
              <p style={{ fontSize: '0.88rem' }}>
                View detailed contribution tracking, filters, and GSoC preparation milestones.
              </p>
            </div>
          </div>
          <Link to="/open-source" className="btn btn-primary">
            View Open-Source Hub
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
