import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { GmailIcon } from "@/components/brand-icons";
import { EmailLink } from "@/components/email-link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { media, projects } from "@/lib/projects";

const suggested = ["novem", "coliving-platform", "sk-trading-billing"];

export default function NotFound() {
  return (
    <Container className="py-20 sm:py-28">
      <div className="max-w-xl">
        <p className="font-mono text-sm text-primary">404</p>
        <h1 className="mt-3 text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3.25rem]">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-lg leading-relaxed">
          The link may be old or the address mistyped. Here are a few good places to start instead.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/">Go to the home page</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/work">See all work</Link>
          </Button>
        </div>
      </div>

      <h2 className="mt-16 text-sm font-medium text-muted-foreground">Popular case studies</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-3 sm:gap-4">
        {suggested.map((slug) => {
          const p = projects.find((x) => x.slug === slug)!;
          return (
            <li key={slug}>
              <Link
                href={`/work/${slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft transition-colors hover:border-primary/40"
              >
                <span className="relative aspect-[16/9] bg-[#141414]">
                  <Image src={media(slug).poster} alt="" fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover object-left-top" />
                </span>
                <span className="flex flex-1 items-center justify-between gap-3 p-4">
                  <span>
                    <span className="block font-display font-semibold tracking-tight text-foreground group-hover:text-primary">
                      {p.short}
                    </span>
                    <span className="mt-0.5 block text-sm text-body">{p.tagline}</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="mt-10 flex flex-wrap items-center gap-2 text-sm text-body">
        Looking for something specific?
        <EmailLink className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
          <GmailIcon className="size-4" /> Email me
        </EmailLink>
      </p>
    </Container>
  );
}
