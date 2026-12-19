import { profileData } from '../../data/profile';
import './Sections.css';

export function AboutSection() {
  const { about } = profileData;
  if (!about.visible) return null;

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">First-principles curiosity, built into practice.</h2>
        </div>

        <div className="story-layout">
          <div className="story-paragraphs">
            {about.story.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
            {(about.hometown || about.schoolingNote) && (
              <p>
                {about.hometown && <span>Hometown: {about.hometown}. </span>}
                {about.schoolingNote && <span>{about.schoolingNote}</span>}
              </p>
            )}
          </div>

          <div className="sidebar-stack">
            <div className="card">
              <span className="meta-label">Core Values</span>
              <ul className="clean-list">
                {about.values.map((val) => (
                  <li key={val}>{val}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <span className="meta-label">Beyond Academics</span>
              <ul className="clean-list">
                {about.beyondAcademics.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
