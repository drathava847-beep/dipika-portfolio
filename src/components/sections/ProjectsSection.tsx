import { useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink, FolderGit2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectsData } from '../../data/projects';
import './Sections.css';

export function ProjectsSection() {
  const visibleProjects = projectsData.filter((p) => p.visible);
  const categories = ['All', ...Array.from(new Set(visibleProjects.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? visibleProjects
      : visibleProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Selected Engineering & Research Work</h2>
          <p className="section-subtitle">
            Case studies of software systems, AI experiments, and product prototypes—documented
            with problem statements, architecture, and lessons learned.
          </p>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="empty-state">
            <FolderGit2 size={28} style={{ color: 'var(--text-muted)', marginBottom: '10px' }} />
            <h3>Projects & Case Studies Coming Soon</h3>
            <p>
              I am currently building and documenting my first-year engineering and AI projects.
              Once ready, each project will appear here with full architecture notes, experiments,
              and source code links.
            </p>
          </div>
        ) : (
          <>
            <div className="filter-bar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="two-col-grid">
              {filtered.map((project) => (
                <article key={project.slug} className="card">
                  <div className="timeline-header">
                    <span className="tag">{project.category}</span>
                    <span className="tag tag-accent">{project.status}</span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{project.name}</h3>
                  <p style={{ fontSize: '0.94rem', marginBottom: '16px' }}>
                    {project.shortDescription}
                  </p>
                  <div className="tag-row" style={{ marginBottom: '18px' }}>
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="card-links">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" aria-label={`View ${project.name} on GitHub`}>
                        <Code2 size={15} /> GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" aria-label={`Open ${project.name} live demo`}>
                        <ExternalLink size={15} /> Live Demo
                      </a>
                    )}
                    <Link to={`/projects/${project.slug}`} className="btn btn-ghost">
                      Read Case Study
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
