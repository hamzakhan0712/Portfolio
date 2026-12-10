import { cacheLife } from "next/cache";

import { site } from "@/lib/site";

export type Repo = {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
};

type ApiRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};

/**
 * The most recently updated public repositories, fetched at build time and refreshed about once a day.
 * Returns an empty list if GitHub cannot be reached, so the page never fails because of it.
 * Set GITHUB_TOKEN to raise the API rate limit; it needs no scopes.
 */
export async function getRecentRepos(limit = 3): Promise<Repo[]> {
  "use cache";
  cacheLife("days");
  try {
    const res = await fetch(`https://api.github.com/users/${site.githubHandle}/repos?sort=pushed&per_page=30`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolio-site",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const repos = (await res.json()) as ApiRepo[];
    return repos
      .filter((r) => !r.fork && !r.archived && r.description && r.name.toLowerCase() !== site.githubHandle.toLowerCase())
      .slice(0, limit)
      .map((r) => ({
        name: r.name,
        url: r.html_url,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        pushedAt: r.pushed_at,
      }));
  } catch {
    return [];
  }
}
