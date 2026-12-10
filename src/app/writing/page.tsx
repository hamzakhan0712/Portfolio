import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/container";
import { formatDate, posts } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes by Hamza Khan on building Django and FastAPI backends: data models, permissions and shipping.",
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  return (
    <div className="relative isolate pt-10 sm:pt-16">
      <div aria-hidden className="dot-grid fade-mask absolute inset-x-0 top-0 -z-10 h-[420px]" />
      <Container className="max-w-[880px]">
        <h1 className="text-[2.75rem] leading-[1] font-semibold tracking-[-0.04em] sm:text-[4rem]">Writing</h1>
        <p className="mt-4 max-w-[56ch] text-[1.0625rem] leading-relaxed text-body">
          Short notes on backend decisions from real projects: the data model, the rules that keep it correct and
          how it ships.
        </p>

        {posts.length ? (
          <ul className="mt-12 divide-y divide-border/70 border-y border-border/70">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/writing/${post.slug}`} className="group grid gap-2 py-7 sm:grid-cols-[9rem_1fr] sm:gap-8">
                  <span className="pt-1 text-sm text-muted-foreground tabular-nums">
                    {post.draft ? "Draft" : formatDate(post.date)}
                  </span>
                  <span>
                    <span className="block font-display text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                      {post.title}
                    </span>
                    <span className="mt-2 block leading-relaxed text-body">{post.description}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-foreground group-hover:text-primary">
                      Read, {post.minutes} min <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-12 rounded-2xl border border-dashed border-border p-8 text-body">
            <p className="font-medium text-foreground">The first post is on its way.</p>
            <p className="mt-1">
              Meanwhile, each{" "}
              <Link href="/work" className="text-primary underline-offset-4 hover:underline">
                case study
              </Link>{" "}
              covers the backend decisions behind a project.
            </p>
          </div>
        )}
      </Container>
    </div>
  );
}
