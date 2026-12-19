import { educationData } from '../../data/education';
import './Sections.css';

export function EducationSection() {
  const visibleEntries = educationData.filter((e) => e.visible);
  if (visibleEntries.length === 0) return null;

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">Academic Foundation</h2>
          <p className="section-subtitle">
            Building a rigorous computer science and AI foundation from the ground up.
          </p>
        </div>

        <div className="timeline">
          {visibleEntries.map((edu) => (
            <article key={edu.id} className="timeline-item card">
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-title">{edu.institution}</h3>
                  <p className="timeline-subtitle">
                    {edu.degree} in {edu.field}
                    {edu.specialization ? ` · Specialization: ${edu.specialization}` : ''}
                  </p>
                </div>
                <span className="tag tag-accent">{edu.status}</span>
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {edu.location}
                {edu.duration ? ` · ${edu.duration}` : ''}
              </p>

              {edu.highlights.length > 0 && (
                <ul className="clean-list">
                  {edu.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}

              {edu.coursework.length > 0 && (
                <div className="tag-row">
                  {edu.coursework.map((course) => (
                    <span key={course} className="tag">
                      {course}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
