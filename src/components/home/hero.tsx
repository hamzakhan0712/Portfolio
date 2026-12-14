"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { FileText } from "lucide-react";

import { GitHubIcon, GmailIcon, LinkedInIcon, WhatsAppIcon } from "@/components/brand-icons";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { EmailLink } from "@/components/email-link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const tile: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.985 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } },
};

function Tile({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <motion.div
      variants={tile}
      className={cn("relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft", className)}
    >
      {children}
    </motion.div>
  );
}

/** Proof that can be checked against the case studies and resume. */
const proof = [
  { value: "2.5+", unit: "years", label: "shipping production Django and FastAPI" },
  { value: "6", unit: "businesses", label: "in India and Germany run on software I built" },
  { value: "v5.2", unit: "", label: "of a GST billing app in daily use since launch", href: "/work/sk-trading-billing" },
];

/** The core stack, each pointing at the case study that shows it best. */
const stack = [
  { name: "Python", href: "/work/novem" },
  { name: "Django", href: "/work/coliving-platform" },
  { name: "DRF", href: "/work/coliving-platform" },
  { name: "FastAPI", href: "/work/novem" },
  { name: "PostgreSQL", href: "/work/call-center-crm" },
  { name: "DuckDB", href: "/work/novem" },
  { name: "WebSockets", href: "/work/call-center-crm" },
  { name: "pytest", href: "/work/novem" },
];

const profiles = [
  { label: "GitHub", href: site.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
  { label: "WhatsApp", href: site.whatsapp, Icon: WhatsAppIcon },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate pt-6 pb-16 sm:pt-10 sm:pb-24">
      <div aria-hidden className="dot-grid fade-mask absolute inset-x-0 top-0 -z-10 h-[780px]" />
      <Container>
        <motion.div
          variants={grid}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-12"
        >
          {/* Introduction */}
          <Tile className="flex flex-col justify-between p-7 sm:p-10 md:col-span-8">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-success/20 bg-success/10 px-3 py-1 text-[0.8125rem] font-medium text-success">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-success/50" />
                  <span className="relative inline-flex size-2 rounded-full bg-success" />
                </span>
                Available for backend and Python roles
              </p>
              <h1
                id="hero-title"
                className="mt-7 max-w-[13ch] text-[2.75rem] leading-[0.98] font-semibold tracking-[-0.045em] sm:text-[3.75rem] lg:text-[4.75rem]"
              >
                I build the backend of business software.
              </h1>
            </div>
            <div className="mt-10">
              <p className="max-w-[56ch] text-[1.0625rem] leading-relaxed text-body sm:text-lg">
                The data model, the APIs and the rules that keep them correct. I ship Django and FastAPI systems
                that businesses in India and Germany use every day, from rent and invoicing to sales teams and
                analytics. Open to roles in Mumbai, Navi Mumbai, Thane or remote.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <Link href="/#work">See my work</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/resume">
                    <FileText className="text-primary" /> Resume
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <EmailLink>
                    <GmailIcon className="!size-[18px]" /> Email me
                  </EmailLink>
                </Button>
                <ul className="ml-1 flex items-center gap-2" aria-label="Profiles">
                  {profiles.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        title={label}
                        className="grid size-12 place-items-center rounded-xl border border-border/80 bg-card shadow-soft transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-foreground/20"
                      >
                        <Icon className="size-5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Tile>

          {/* Portrait */}
          <Tile className="aspect-[4/5] bg-[#141414] md:col-span-4 md:aspect-auto md:min-h-[540px]">
            <Image
              src="/hamza-khan-portrait.jpg"
              alt="Hamza Khan in a dark suit, arms folded"
              fill
              preload
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-3 bottom-3 rounded-xl bg-card/92 px-4 py-3 backdrop-blur-sm">
              <p className="font-display text-[0.9375rem] font-semibold tracking-tight text-foreground">{site.name}</p>
              <p className="text-[0.8125rem] text-body">
                {site.role}, {site.location}
              </p>
            </div>
          </Tile>

          {/* Proof strip */}
          <Tile className="md:col-span-12">
            <div className="grid grid-cols-3 lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.7fr)]">
              {proof.map((p) => {
                const body = (
                  <>
                    <p className="flex items-baseline gap-1.5">
                      <span className="font-display text-[1.625rem] leading-none font-semibold tracking-[-0.03em] text-foreground sm:text-[2rem]">
                        {p.value}
                      </span>
                      {p.unit ? <span className="hidden text-[0.9375rem] font-medium text-foreground sm:inline">{p.unit}</span> : null}
                    </p>
                    <p className="mt-2 text-xs leading-snug text-body sm:text-sm">
                      {p.unit ? <span className="font-medium text-foreground sm:hidden">{p.unit} </span> : null}
                      {p.label}
                    </p>
                  </>
                );
                return p.href ? (
                  <Link
                    key={p.value}
                    href={p.href}
                    className="group block border-l border-border/70 px-4 py-5 transition-colors hover:bg-accent/50 sm:px-7"
                  >
                    {body}
                  </Link>
                ) : (
                  <div key={p.value} className="border-border/70 px-4 py-5 sm:px-7 [&:not(:first-child)]:border-l">
                    {body}
                  </div>
                );
              })}
              <div className="col-span-3 border-t border-border/70 px-4 py-5 sm:px-7 lg:col-span-1 lg:border-t-0 lg:border-l">
                <p className="text-sm font-medium text-foreground">Core stack</p>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Core stack">
                  {stack.map((s) => (
                    <li key={s.name}>
                      <Link
                        href={s.href}
                        title={`See ${s.name} in a case study`}
                        className="block rounded-md border border-border/70 bg-background px-2 py-0.5 text-[0.8125rem] text-foreground/85 transition-colors hover:border-primary/40 hover:bg-accent hover:text-accent-foreground"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Tile>
        </motion.div>
      </Container>
    </section>
  );
}
