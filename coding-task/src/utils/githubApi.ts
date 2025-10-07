import { GitHubSearchResponse } from '@/types/github';

const GITHUB_API_BASE = 'https://api.github.com';

export async function fetchPopularRepositories(page: number = 1): Promise<GitHubSearchResponse> {
  const url = `${GITHUB_API_BASE}/search/repositories?q=stars:>5000&sort=stars&order=desc&per_page=30&page=${page}`;
  
  const response = await fetch(url, {
    headers: {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'GitHub-Repository-Explorer',
    },
    // Add cache control for server-side rendering
    next: { revalidate: 300 }, // Cache for 5 minutes
  });

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export async function searchRepositories(keyword: string, page: number = 1): Promise<GitHubSearchResponse> {
  const encodedKeyword = encodeURIComponent(keyword);
  const url = `${GITHUB_API_BASE}/search/repositories?q=${encodedKeyword}+stars:>1000&sort=stars&order=desc&per_page=30&page=${page}`;
  
  const response = await fetch(url, {
    headers: {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'GitHub-Repository-Explorer',
    },
    // No caching for search results to get fresh data
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}