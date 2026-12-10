import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Container } from "@/components/container";
import { getProject } from "@/lib/projects";
import { site } from "@/lib/site";
import { allPosts, formatDate, getPost } from "@/lib/writing";

// Every post is listed so the route always has static params; drafts then 404 in production.
export function generateStaticParams() {
  return allPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/writing/${slug}` },
    openGraph: {
      type: "article",
      title: `${post.title} | ${site.name}`,
      description: post.description,
      url: `${site.url}/writing/${slug}`,
      publishedTime: post.date,
      authors: [site.name],
    },
    ...(post.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function PostPage({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { default: Body } = await import(`@/content/writing/${slug}.mdx`);
  const project = post.project ? getProject(post.project) : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    url: `${site.url}/writing/${slug}`,
    keywords: post.tags.join(", "),
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <article className="relative isolate pt-8 sm:pt-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div aria-hidden className="dot-grid fade-mask absolute inset-x-0 top-0 -z-10 h-[420px]" />
      <Container className="max-w-[760px]">
        <Link
          href="/writing"
          className="inline-flex items-center gap-1.5 rounded-lg py-1 text-sm text-body transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" /> All writing
        </Link>
        {post.draft ? (
          <p className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-foreground">
            Draft. Only visible while developing; set <code className="font-mono">draft: false</code> in
            src/lib/writing.ts to publish.
          </p>
        ) : null}
        <header className="mt-6">
          <p className="text-sm text-muted-foreground tabular-nums">
            {formatDate(post.date)}, {post.minutes} min read
          </p>
          <h1 className="mt-3 text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.035em] sm:text-[3rem]">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed">{post.description}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Topics">
            {post.tags.map((t) => (
              <li key={t} className="rounded-md border border-border/70 bg-card px-2 py-0.5 text-xs text-foreground/80">
                {t}
              </li>
            ))}
          </ul>
        </header>

        <div className="prose-case mt-12 min-w-0 border-t border-border/70 pt-10">
          <Body />
        </div>

        {project ? (
          <Link
            href={`/work/${project.slug}`}
            className="group mt-14 flex items-center justify-between gap-4 rounded-2xl border border-border/80 bg-card p-6 shadow-soft transition-colors hover:border-primary/40"
          >
            <span>
              <span className="block text-sm text-muted-foreground">From the case study</span>
              <span className="block font-display text-lg font-semibold tracking-tight text-foreground group-hover:text-primary">
                {project.title}
              </span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
          </Link>
        ) : null}
      </Container>
    </article>
  );
}
