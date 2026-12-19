import { useState } from 'react';
import { skillsData } from '../../data/skills';
import type { SkillLevel } from '../../types/portfolio';
import './Sections.css';

const LEVELS: Array<'All' | SkillLevel> = [
  'All',
  'Practical experience',
  'Currently learning',
  'Theoretical knowledge',
];

export function SkillsSection() {
  const [selectedLevel, setSelectedLevel] = useState<'All' | SkillLevel>('All');
  const visibleCategories = skillsData.filter((c) => c.visible);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title">Capabilities & Active Learning</h2>
          <p className="section-subtitle">
            Distinguishing clearly between concepts studied theoretically, technologies I am
            actively learning, and skills applied in practice.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter skills by experience level">
          {LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              className={`filter-btn ${selectedLevel === level ? 'active' : ''}`}
              onClick={() => setSelectedLevel(level)}
            >
              {level}
            </button>
          ))}
        </div>

        <div className="two-col-grid">
          {visibleCategories.map((category) => {
            const filteredItems =
              selectedLevel === 'All'
                ? category.items
                : category.items.filter((item) => item.level === selectedLevel);

            if (filteredItems.length === 0) return null;

            return (
              <div key={category.id} className="card">
                <h3 style={{ fontSize: '1.15rem', marginBottom: '6px' }}>{category.title}</h3>
                <p style={{ fontSize: '0.88rem' }}>{category.description}</p>

                <div className="skill-list">
                  {filteredItems.map((skill) => (
                    <div key={skill.name} className="skill-row">
                      <div>
                        <span className="skill-name">{skill.name}</span>
                        {skill.context && <span className="skill-context">{skill.context}</span>}
                      </div>
                      <span className="skill-level">{skill.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
