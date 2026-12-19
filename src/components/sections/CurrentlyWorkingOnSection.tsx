import { currentlyWorkingOn } from '../../data/openSource';
import './Sections.css';

export function CurrentlyWorkingOnSection() {
  return (
    <section id="currently" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Currently Working On</span>
          <h2 className="section-title">Active Focus</h2>
          <p className="section-subtitle">
            What I am currently building, contributing to, and learning.
          </p>
        </div>

        <div className="three-col-grid">
          {currentlyWorkingOn.map((item) => (
            <div key={item.title} className="card">
              <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{item.title}</h3>
              <p style={{ fontSize: '0.92rem' }}>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
