import { Award } from 'lucide-react';
import { achievementsData, journeyEntriesData } from '../data/researchAndJourney';

export function JourneyPage() {
  const visibleEntries = journeyEntriesData.filter((e) => e.visible);
  const visibleAchievements = achievementsData.filter((a) => a.visible);

  return (
    <div className="container" style={{ padding: '56px 24px 88px' }}>
      <div className="section-header">
        <span className="section-eyebrow">Engineering & Learning Journey</span>
        <h1 className="section-title">Continuous Growth in Public</h1>
        <p className="section-subtitle">
          A living log of concepts studied, practical implementations, technical mistakes, and next
          learning objectives throughout my B.Tech journey.
        </p>
      </div>

      <div className="timeline" style={{ marginBottom: '56px' }}>
        {visibleEntries.map((entry) => (
          <article key={entry.id} className="timeline-item card">
            <span className="meta-label">{entry.date}</span>
            <h2 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>{entry.topic}</h2>

            <p style={{ fontSize: '0.92rem', marginBottom: '10px' }}>
              <strong>Implementation:</strong> {entry.practicalImplementation}
            </p>
            <p style={{ fontSize: '0.92rem', marginBottom: '10px' }}>
              <strong>Challenges & Lessons:</strong> {entry.challengesAndLessons}
            </p>
            <p style={{ fontSize: '0.92rem', color: 'var(--accent-text)' }}>
              <strong>Next Objective:</strong> {entry.nextObjective}
            </p>

            <div className="tag-row">
              {entry.conceptsStudied.map((c) => (
                <span key={c} className="tag">
                  {c}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <h2 style={{ fontSize: '1.6rem', marginBottom: '18px' }}>Achievements & Milestones</h2>
      {visibleAchievements.length === 0 ? (
        <div className="empty-state">
          <Award size={26} style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
          <h3>Milestones & Achievements</h3>
          <p>
            Verified academic, open-source, and competition milestones will be added here as they
            are earned.
          </p>
        </div>
      ) : (
        <div className="two-col-grid">
          {visibleAchievements.map((item) => (
            <article key={item.id} className="card">
              <span className="tag tag-accent">{item.category}</span>
              <h3 style={{ fontSize: '1.15rem', margin: '10px 0 6px' }}>{item.title}</h3>
              <p style={{ fontSize: '0.9rem' }}>{item.description}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
