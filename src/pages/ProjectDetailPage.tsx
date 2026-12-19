import { ArrowLeft, Code2, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { projectsData } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug && p.visible);

  if (!project) {
    return (
      <section className="section" style={{ borderTop: 'none' }}>
        <div className="container">
          <Link to="/#projects" className="btn btn-ghost" style={{ paddingLeft: 0, marginBottom: '20px' }}>
            <ArrowLeft size={16} /> Back to Projects
          </Link>
          <div className="empty-state">
            <h1>Project Not Found</h1>
            <p>This project case study is either not published yet or does not exist.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section" style={{ borderTop: 'none' }}>
      <div className="container" style={{ maxWidth: '840px' }}>
        <Link to="/#projects" className="btn btn-ghost" style={{ paddingLeft: 0, marginBottom: '24px' }}>
          <ArrowLeft size={16} /> Back to Projects
        </Link>

        <div className="tag-row" style={{ marginBottom: '14px' }}>
          <span className="tag">{project.category}</span>
          <span className="tag tag-accent">{project.status}</span>
        </div>

        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '14px' }}>{project.name}</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '24px' }}>{project.shortDescription}</p>

        <div className="hero-actions" style={{ marginBottom: '36px' }}>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <Code2 size={16} /> Source Code
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card">
            <h2 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Problem Statement & Motivation</h2>
            <p style={{ marginBottom: '10px' }}>{project.problemStatement}</p>
            <p>{project.motivation}</p>
          </div>

          <div className="card">
            <h2 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Solution & Architecture</h2>
            <p style={{ marginBottom: '10px' }}>{project.solution}</p>
            <p>{project.architecture}</p>
          </div>

          <div className="card">
            <h2 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Individual Contribution</h2>
            <p>{project.individualContribution}</p>
          </div>

          {project.challenges && (
            <div className="card">
              <h2 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Engineering Challenges</h2>
              <p>{project.challenges}</p>
            </div>
          )}

          {project.experimentsAndFindings && (
            <div className="card">
              <h2 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Experiments & Findings</h2>
              <p>{project.experimentsAndFindings}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
