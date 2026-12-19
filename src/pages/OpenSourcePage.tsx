import { useState } from 'react';
import { Code2, ExternalLink, GitPullRequest } from 'lucide-react';
import { openSourceIntro, openSourceOrgsData, pullRequestsData } from '../data/openSource';
import { profileData } from '../data/profile';
import { useGitHubData } from '../hooks/useGitHubData';
import type { PRStatus } from '../types/portfolio';

const PR_STATUSES: Array<'All' | PRStatus> = ['All', 'Merged', 'Open', 'Draft', 'Work in progress'];

export function OpenSourcePage() {
  const [statusFilter, setStatusFilter] = useState<'All' | PRStatus>('All');
  const visibleOrgs = openSourceOrgsData.filter((o) => o.visible);
  const visiblePRs = pullRequestsData.filter((pr) => pr.visible);
  const filteredPRs =
    statusFilter === 'All' ? visiblePRs : visiblePRs.filter((pr) => pr.status === statusFilter);

  const github = useGitHubData(profileData.links.github);

  return (
    <div className="container" style={{ padding: '56px 24px 88px' }}>
      <div className="section-header">
        <span className="section-eyebrow">Open Source</span>
        <h1 className="section-title">{openSourceIntro.title}</h1>
        <p className="section-subtitle">{openSourceIntro.description}</p>
      </div>

      {openSourceIntro.gsocVisible && (
        <div className="card" style={{ marginBottom: '40px' }}>
          <span className="meta-label">Google Summer of Code (GSoC) Preparation</span>
          <h2 style={{ fontSize: '1.35rem', margin: '6px 0 10px' }}>
            Structured Preparation & Learning Objectives
          </h2>
          <ul className="clean-list">
            {openSourceIntro.gsocFocus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      <h2 style={{ fontSize: '1.6rem', marginBottom: '18px' }}>Organizations Explored</h2>
      <div className="two-col-grid" style={{ marginBottom: '48px' }}>
        {visibleOrgs.map((org) => (
          <article key={org.id} className="card">
            <div className="timeline-header">
              <h3 style={{ fontSize: '1.2rem' }}>{org.name}</h3>
              <span className="tag tag-accent">{org.status}</span>
            </div>
            <p style={{ fontSize: '0.94rem', marginBottom: '10px' }}>{org.description}</p>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{org.involvement}</p>
            <div className="tag-row" style={{ marginBottom: '16px' }}>
              {org.technologies.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href={org.officialUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                Website <ExternalLink size={14} />
              </a>
              {org.repoUrl && (
                <a href={org.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <Code2 size={14} /> Repositories
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <h2 style={{ fontSize: '1.6rem', marginBottom: '16px' }}>Pull Requests & Contributions</h2>
      <div className="filter-bar">
        {PR_STATUSES.map((status) => (
          <button
            key={status}
            type="button"
            className={`filter-btn ${statusFilter === status ? 'active' : ''}`}
            onClick={() => setStatusFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {filteredPRs.length === 0 ? (
        <div className="empty-state" style={{ marginBottom: '48px' }}>
          <GitPullRequest size={26} style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
          <h3>No Pull Requests Published Yet</h3>
          <p>
            As I submit and merge pull requests, they will be documented here with the problem
            addressed, solution implemented, and direct links.
          </p>
        </div>
      ) : (
        <div className="two-col-grid" style={{ marginBottom: '48px' }}>
          {filteredPRs.map((pr) => (
            <article key={pr.id} className="card">
              <div className="timeline-header">
                <span className="tag">{pr.organization}</span>
                <span className="tag tag-accent">{pr.status}</span>
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '6px' }}>
                {pr.title} ({pr.prNumber})
              </h3>
              <p style={{ fontSize: '0.9rem', marginBottom: '10px' }}>{pr.description}</p>
              {pr.prUrl && (
                <a href={pr.prUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  View Pull Request <ExternalLink size={14} />
                </a>
              )}
            </article>
          ))}
        </div>
      )}

      {profileData.links.github && (
        <div>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '16px' }}>Public GitHub Activity</h2>
          {github.loading && <p>Loading public GitHub repositories...</p>}
          {github.error && <p style={{ color: 'var(--text-muted)' }}>{github.error}</p>}
          {!github.loading && !github.error && github.repos.length > 0 && (
            <div className="three-col-grid">
              {github.repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="card"
                >
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>{repo.name}</h3>
                  <p style={{ fontSize: '0.86rem', marginBottom: '12px' }}>
                    {repo.description || 'No description provided.'}
                  </p>
                  {repo.language && <span className="tag">{repo.language}</span>}
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
