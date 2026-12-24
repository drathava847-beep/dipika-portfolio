import { Code2, ExternalLink, GitPullRequest } from 'lucide-react';
import type { OpenSourceOrg } from '../types/portfolio';

export function OpenSourceLinks({ org }: { org: OpenSourceOrg }) {
  return (
    <div className="card-links">
      {org.repoUrl && (
        <a href={org.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" aria-label={`View ${org.name} on GitHub`}>
          <Code2 size={14} /> GitHub
        </a>
      )}
      {org.contributionsUrl && (
        <a href={org.contributionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" aria-label={`View my pull requests in ${org.name}`}>
          <GitPullRequest size={14} /> My Pull Requests
        </a>
      )}
      {org.officialUrl !== org.repoUrl && (
        <a href={org.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" aria-label={`Visit ${org.name} website`}>
          Website <ExternalLink size={14} />
        </a>
      )}
    </div>
  );
}
