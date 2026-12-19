import { BookOpen, ExternalLink } from 'lucide-react';
import { aiTopicsStudied, researchPapersData } from '../data/researchAndJourney';

export function ResearchPage() {
  const visiblePapers = researchPapersData.filter((p) => p.visible);

  return (
    <div className="container" style={{ padding: '56px 24px 88px' }}>
      <div className="section-header">
        <span className="section-eyebrow">Artificial Intelligence & Research</span>
        <h1 className="section-title">Understanding AI Beyond the Surface</h1>
        <p className="section-subtitle">
          A structured record of the computing foundations, model architectures, and reliability
          questions I am studying—distinguishing theoretical study from original research.
        </p>
      </div>

      <div className="three-col-grid" style={{ marginBottom: '48px' }}>
        {aiTopicsStudied.map((group) => (
          <div key={group.group} className="card">
            <h2 style={{ fontSize: '1.15rem', marginBottom: '12px' }}>{group.group}</h2>
            <ul className="clean-list">
              {group.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: '1.6rem', marginBottom: '18px' }}>Research Papers Studied</h2>
      {visiblePapers.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={26} style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
          <h3>Reading Notes & Paper Breakdowns Coming Soon</h3>
          <p>
            I am compiling structured notes on foundational AI and LLM papers—covering each
            paper&apos;s core problem, findings, and my own observations.
          </p>
        </div>
      ) : (
        <div className="two-col-grid">
          {visiblePapers.map((paper) => (
            <article key={paper.id} className="card">
              <span className="meta-label">
                {paper.authors} · {paper.year}
              </span>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>{paper.title}</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: '10px' }}>
                <strong>Problem:</strong> {paper.mainProblem}
              </p>
              <p style={{ fontSize: '0.9rem', marginBottom: '12px' }}>
                <strong>My Understanding:</strong> {paper.myUnderstanding}
              </p>
              {paper.paperUrl && (
                <a href={paper.paperUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  Read Paper <ExternalLink size={14} />
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
