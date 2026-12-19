import { Code2, Download, ExternalLink, FileText, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileData } from '../../data/profile';
import './Sections.css';

export function ContactSection() {
  const { links, resume } = profileData;

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Contact & Resume</span>
          <h2 className="section-title">Let&apos;s Connect</h2>
          <p className="section-subtitle">
            Open to connecting with engineers, open-source maintainers, recruiters, and fellow
            students.
          </p>
        </div>

        <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
          {links.email && (
            <a href={`mailto:${links.email}`} className="btn btn-primary">
              <Mail size={16} />
              {links.email}
            </a>
          )}

          {links.github && (
            <a href={links.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <Code2 size={16} />
              GitHub
            </a>
          )}

          {links.linkedin && (
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <ExternalLink size={16} />
              LinkedIn
            </a>
          )}

          {resume.available && resume.url && (
            <>
              <Link to="/resume" className="btn btn-secondary">
                <FileText size={16} />
                View Resume
              </Link>
              <a
                href={resume.url}
                download="Dipika_Rathava_Resume.pdf"
                className="btn btn-secondary"
              >
                <Download size={16} />
                Download Resume
              </a>
              {resume.withPhotoUrl && (
                <a
                  href={resume.withPhotoUrl}
                  download="Dipika_Rathava_Resume_With_Photo.pdf"
                  className="btn btn-secondary"
                >
                  <Download size={16} />
                  Resume (With Photo)
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
