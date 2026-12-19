import { useState } from 'react';
import { Download, ExternalLink, FileText, Printer } from 'lucide-react';
import { profileData } from '../data/profile';

export function ResumePage() {
  const { resume, name } = profileData;
  const [previewError, setPreviewError] = useState(false);

  if (!resume.available || !resume.url) {
    return (
      <div className="container" style={{ padding: '56px 24px 88px' }}>
        <div className="empty-state">
          <FileText size={28} style={{ color: 'var(--text-muted)', marginBottom: '10px' }} />
          <h1>Resume Unavailable</h1>
          <p>The resume PDF is currently being updated. Please check back soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '56px 24px 88px' }}>
      <div className="section-header" style={{ marginBottom: '28px' }}>
        <span className="section-eyebrow">Resume</span>
        <h1 className="section-title">{name} — Resume</h1>
        <p className="section-subtitle">
          {resume.lastUpdated ? `Last updated: ${resume.lastUpdated}` : 'Current version'}
        </p>
      </div>

      <div className="hero-actions" style={{ marginBottom: '28px' }}>
        <a
          href={resume.url}
          download="Dipika_Rathava_Resume.pdf"
          className="btn btn-primary"
        >
          <Download size={16} />
          Download ATS Resume (PDF)
        </a>
        {resume.withPhotoUrl && (
          <a
            href={resume.withPhotoUrl}
            download="Dipika_Rathava_Resume_With_Photo.pdf"
            className="btn btn-secondary"
          >
            <Download size={16} />
            Download Resume (With Photo)
          </a>
        )}
        <a
          href={resume.url}
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary"
        >
          <ExternalLink size={16} />
          Open in New Tab
        </a>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => window.print()}
        >
          <Printer size={16} />
          Print
        </button>
      </div>

      {previewError ? (
        <div className="empty-state">
          <FileText size={28} style={{ color: 'var(--text-muted)', marginBottom: '10px' }} />
          <h2>PDF Preview Unavailable in This Browser</h2>
          <p style={{ marginBottom: '16px' }}>
            Your browser could not render the embedded PDF preview. You can still download or open
            the resume directly.
          </p>
          <a
            href={resume.url}
            download="Dipika_Rathava_Resume.pdf"
            className="btn btn-primary"
          >
            <Download size={16} />
            Download Dipika_Rathava_Resume.pdf
          </a>
        </div>
      ) : (
        <div
          className="card"
          style={{ padding: 0, overflow: 'hidden', height: '82vh', minHeight: '620px' }}
        >
          <iframe
            src={resume.url}
            title={`${name} Resume PDF`}
            width="100%"
            height="100%"
            style={{ border: 'none', display: 'block' }}
            onError={() => setPreviewError(true)}
          />
        </div>
      )}
    </div>
  );
}
