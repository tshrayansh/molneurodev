/**
 * Global Site Configuration & Helpers
 * Supports both GitHub Pages subpaths (e.g. /REPO-NAME/) and custom domain roots.
 */

// Dynamically determine BASE_PATH based on current location
export function getBasePath() {
  const path = window.location.pathname;
  // If hosted on GitHub pages under a repository subpath (e.g. /username/repo/ or /repo/)
  const isGitHubPages = window.location.hostname.endsWith('github.io');
  if (isGitHubPages) {
    const segments = path.split('/').filter(Boolean);
    if (segments.length > 0 && !segments[0].includes('.html')) {
      return `/${segments[0]}/`;
    }
  }
  return './';
}

export const BASE_PATH = getBasePath();

export async function fetchJson(relativePath) {
  try {
    const response = await fetch(relativePath);
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status} fetching ${relativePath}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Data load error:', error);
    return null;
  }
}
