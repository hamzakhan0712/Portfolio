"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, FileText } from "lucide-react";

import { GmailIcon } from "@/components/brand-icons";
import { EmailLink } from "@/components/email-link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";

/**
 * A short call to action above the footer. The home page already ends with a full contact
 * section, so it is shown everywhere else.
 */
export function FooterCta() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <Container className="pt-10">
      <div className="flex flex-col gap-6 rounded-2xl bg-brand p-7 text-white sm:p-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-2xl font-semibold tracking-tight text-white sm:text-[1.75rem]">
            Looking for a backend engineer?
          </p>
          <p className="mt-2 max-w-[52ch] text-indigo-100">
            Email is the quickest way to reach me. I&apos;m happy to walk through the code behind any of these
            projects.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button asChild size="lg" variant="inverse">
            <EmailLink>
              <GmailIcon className="!size-[18px]" /> Email me
            </EmailLink>
          </Button>
          <Button
            asChild
            size="lg"
            className="border border-white/30 bg-white/10 text-white shadow-none hover:bg-white/20"
          >
            <Link href="/resume">
              <FileText /> Resume
            </Link>
          </Button>
        </div>
      </div>
    </Container>
  );
}

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className="group inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-border/80 bg-card px-3 py-1.5 font-medium text-foreground shadow-soft transition-colors hover:border-primary/40 hover:text-primary"
    >
      Back to top
      <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
    </button>
  );
}
