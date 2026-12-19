import { useEffect, useState } from 'react';

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  fork: boolean;
  updated_at: string;
}

export interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
}

interface GitHubState {
  loading: boolean;
  error: string | null;
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
}

function extractUsername(githubUrl: string | null): string | null {
  if (!githubUrl) return null;
  try {
    const url = new URL(githubUrl);
    const parts = url.pathname.split('/').filter(Boolean);
    return parts[0] || null;
  } catch {
    return null;
  }
}

export function useGitHubData(githubUrl: string | null): GitHubState {
  const username = extractUsername(githubUrl);
  const [state, setState] = useState<GitHubState>({
    loading: Boolean(username),
    error: null,
    profile: null,
    repos: [],
  });

  useEffect(() => {
    if (!username) {
      setState({ loading: false, error: null, profile: null, repos: [] });
      return;
    }

    const controller = new AbortController();

    async function fetchPublicData() {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
          fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=6&type=owner`,
            { signal: controller.signal }
          ),
        ]);

        if (userRes.status === 403 || reposRes.status === 403) {
          throw new Error('GitHub API rate limit reached. Showing curated portfolio data.');
        }

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('Unable to load public GitHub data right now.');
        }

        const profileData = (await userRes.json()) as GitHubProfile;
        const reposData = (await reposRes.json()) as GitHubRepo[];

        setState({
          loading: false,
          error: null,
          profile: profileData,
          repos: Array.isArray(reposData) ? reposData.filter((r) => !r.fork) : [],
        });
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setState({
          loading: false,
          error: (err as Error).message || 'Network error while fetching GitHub data.',
          profile: null,
          repos: [],
        });
      }
    }

    fetchPublicData();
    return () => controller.abort();
  }, [username]);

  return state;
}
