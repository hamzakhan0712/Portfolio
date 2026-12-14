import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from "lucide-react";

import { GitHubIcon, GmailIcon } from "@/components/brand-icons";
import { Clips } from "@/components/case/clips";
import { Gallery } from "@/components/case/gallery";
import { Container } from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmailLink } from "@/components/email-link";
import { getProject, media, projects } from "@/lib/projects";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const og = media(slug).og;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} | ${site.name}`,
      description: project.summary,
      url: `${site.url}/work/${slug}`,
      images: [{ url: og, width: 1200, height: 630, alt: project.title }],
    },
    twitter: { card: "summary_large_image", images: [og] },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { default: Body } = await import(`@/content/work/${slug}.mdx`);
  const m = media(slug);
  const i = projects.indexOf(project);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  const clips = project.clips.map((c) => ({
    ...c,
    ...m.clip(c.name),
    portrait: project.portraitClips?.includes(c.name),
  }));

  const url = `${site.url}/work/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: project.title,
        headline: project.title,
        description: project.summary,
        url,
        image: `${site.url}${m.og}`,
        keywords: project.stack.join(", "),
        creator: { "@type": "Person", name: site.name, url: site.url },
        ...(project.code.href ? { codeRepository: project.code.href } : {}),
        ...(project.live ? { sameAs: project.live } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/work` },
          { "@type": "ListItem", position: 3, name: project.short, item: url },
        ],
      },
    ],
  };

  return (
    <article className="relative isolate pt-8 sm:pt-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div aria-hidden className="dot-grid fade-mask absolute inset-x-0 top-0 -z-10 h-[520px]" />

      <Container>
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 rounded-lg py-1 text-sm text-body transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" /> All work
        </Link>

        <header className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-[0.9375rem] text-muted-foreground">{project.kind}</p>
            <h1 className="mt-3 text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] sm:text-[3.5rem] lg:text-[4rem]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed">{project.summary}</p>
            {project.code.href || project.live ? (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.code.href ? (
                  <Button asChild variant="outline">
                    <a href={project.code.href} target="_blank" rel="noreferrer">
                      <GitHubIcon className="!size-[18px]" /> {project.code.label}
                      <ArrowUpRight className="text-muted-foreground" />
                    </a>
                  </Button>
                ) : null}
                {project.live ? (
                  <Button asChild>
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Visit {project.live.replace(/^https?:\/\/(www\.)?/, "")} <ArrowUpRight />
                    </a>
                  </Button>
                ) : null}
              </div>
            ) : null}
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 rounded-2xl border border-border/80 bg-card p-5 text-sm shadow-soft lg:col-span-4 lg:grid-cols-1">
            <Meta label="My role">{project.role}</Meta>
            <Meta label="Product">{project.product}</Meta>
            <Meta label="Code">
              {project.code.href ? (
                <a href={project.code.href} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                  {project.code.label}
                </a>
              ) : (
                project.code.label
              )}
            </Meta>
            {project.live ? (
              <Meta label="Live site">
                <a href={project.live} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                  {project.live.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              </Meta>
            ) : null}
          </dl>
        </header>

        {/* Walkthrough */}
        <figure className="mt-10 overflow-hidden rounded-2xl border border-border/80 bg-[#141414] shadow-soft sm:mt-14">
          <video
            controls
            preload="none"
            playsInline
            poster={m.poster}
            className="aspect-video w-full"
            aria-label={`Walkthrough video of ${project.short}`}
          >
            <source src={m.walkthrough} type="video/mp4" />
            <track kind="captions" src={m.captions} srcLang="en" label="English" default />
          </video>
        </figure>
        <p className="mt-3 text-sm text-muted-foreground">
          Full walkthrough with captions, shown with demo data.
        </p>

        {/* Facts */}
        <ul className="mt-10 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {project.facts.map((f) => (
            <li key={f.label} className="rounded-2xl bg-secondary/70 px-6 py-5">
              <span className="block font-display text-3xl font-semibold tracking-tight text-foreground">
                {f.value}
              </span>
              <span className="mt-1 block text-sm">{f.label}</span>
            </li>
          ))}
        </ul>

        {/* Results and client words, shown only once there are real ones */}
        {project.outcomes?.length || project.testimonial ? (
          <section aria-labelledby="results-title" className="mt-16">
            <h2 id="results-title" className="mb-6 text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
              Results
            </h2>
            <div className="grid gap-3 sm:gap-4 lg:grid-cols-12">
              {project.outcomes?.length ? (
                <ul
                  className={`grid gap-3 sm:grid-cols-2 sm:gap-4 ${project.testimonial ? "lg:col-span-7" : "lg:col-span-12 lg:grid-cols-4"}`}
                >
                  {project.outcomes.map((o) => (
                    <li key={o.label} className="rounded-2xl border border-success/25 bg-success/10 px-6 py-5">
                      <span className="block font-display text-3xl font-semibold tracking-tight text-foreground">
                        {o.value}
                      </span>
                      <span className="mt-1 block text-sm">{o.label}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {project.testimonial ? (
                <figure
                  className={`flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-7 shadow-soft ${project.outcomes?.length ? "lg:col-span-5" : "lg:col-span-12"}`}
                >
                  <Quote aria-hidden className="size-6 text-primary" />
                  <blockquote className="mt-3 text-lg leading-relaxed text-foreground">
                    {project.testimonial.quote}
                  </blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-medium text-foreground">{project.testimonial.name}</span>,{" "}
                    {project.testimonial.role}
                  </figcaption>
                </figure>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* Story + aside */}
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="prose-case min-w-0 max-w-[68ch] lg:col-span-8">
            <Body />
          </div>
          <aside className="space-y-4 lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-soft">
              <h2 className="text-base font-semibold">In short</h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed">
                {project.highlights.map((h) => (
                  <li key={h} className="relative pl-4">
                    <span aria-hidden className="absolute top-[0.6em] left-0 size-1.5 rounded-full bg-primary" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-secondary/70 p-6">
              <h2 className="text-base font-semibold">Stack</h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <li key={s}>
                    <Badge>{s}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <section aria-labelledby="clips-title" className="mt-20">
          <h2 id="clips-title" className="mb-6 text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
            Feature clips
          </h2>
          <Clips clips={clips} />
        </section>

        <section aria-labelledby="screens-title" className="mt-20">
          <h2 id="screens-title" className="mb-6 text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
            Screens
          </h2>
          <Gallery shots={project.gallery} />
        </section>

        <nav aria-label="More case studies" className="mt-20 grid gap-3 sm:grid-cols-2 sm:gap-4">
          <PagerLink href={`/work/${prev.slug}`} direction="Previous" title={prev.short} />
          <PagerLink href={`/work/${next.slug}`} direction="Next" title={next.short} />
        </nav>

        <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl bg-brand px-7 py-6 text-white sm:flex-row sm:items-center">
          <p className="font-display text-lg font-medium tracking-tight">Want to talk through how this was built?</p>
          <Button asChild variant="inverse">
            <EmailLink subject={project.short}>
              <GmailIcon className="!size-[18px]" /> Email me
            </EmailLink>
          </Button>
        </div>
      </Container>
    </article>
  );
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-medium text-foreground">{children}</dd>
    </div>
  );
}

function PagerLink({ href, direction, title }: { href: string; direction: "Previous" | "Next"; title: string }) {
  const next = direction === "Next";
  return (
    <Link
      href={href}
      className={`group flex items-center gap-4 rounded-2xl border border-border/80 bg-card p-6 shadow-soft transition-colors hover:border-primary/40 ${next ? "sm:flex-row-reverse sm:text-right" : ""}`}
    >
      {next ? (
        <ArrowRight className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
      ) : (
        <ArrowLeft className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
      )}
      <span>
        <span className="block text-sm text-muted-foreground">{direction}</span>
        <span className="block font-display text-lg font-semibold tracking-tight text-foreground">{title}</span>
      </span>
    </Link>
  );
}
