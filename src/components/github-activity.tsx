import { ArrowUpRight, Star } from "lucide-react";

import { GitHubIcon } from "@/components/brand-icons";
import { getRecentRepos } from "@/lib/github";
import { site } from "@/lib/site";

function month(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
}

/** Recently updated public repositories. Renders nothing if GitHub could not be reached at build time. */
export async function GitHubActivity({ headingLevel: H = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const repos = await getRecentRepos();
  if (!repos.length) return null;
  return (
    <section aria-labelledby="github-title" className="mt-12">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <H id="github-title" className="text-sm font-medium text-muted-foreground">
          Recently updated on GitHub
        </H>
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <GitHubIcon className="size-4" /> @{site.githubHandle}
        </a>
      </div>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {repos.map((r) => (
          <li key={r.name}>
            <a
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col rounded-2xl border border-border/80 bg-card p-5 shadow-soft transition-colors hover:border-primary/40"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="min-w-0 font-display font-semibold tracking-tight break-words text-foreground group-hover:text-primary">
                  {r.name}
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
              </span>
              <span className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-body">
                {r.description}
              </span>
              <span className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                {r.language ? <span className="text-foreground/80">{r.language}</span> : null}
                {r.stars ? (
                  <span className="inline-flex items-center gap-1">
                    <Star aria-hidden className="size-3.5" />
                    {r.stars}
                  </span>
                ) : null}
                <span>Updated {month(r.pushedAt)}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
