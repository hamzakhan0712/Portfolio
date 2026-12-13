import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";

import { GitHubIcon, GmailIcon, LinkedInIcon, PhoneIcon } from "@/components/brand-icons";
import { Container } from "@/components/container";
import { PrintButton } from "@/components/print-button";
import { Button } from "@/components/ui/button";
import { resume, resumePdf, resumeUpdated } from "@/lib/resume";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Hamza Khan, backend engineer in Thane, Mumbai: Django, FastAPI and PostgreSQL, 2.5+ years building billing, CRM and property-management systems.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <div className="relative isolate pt-8 sm:pt-12 print:pt-0">
      <div aria-hidden className="dot-grid fade-mask absolute inset-x-0 top-0 -z-10 h-[420px] print:hidden" />
      <Container className="print:max-w-none print:px-0">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between print:hidden">
          <div>
            <h1 className="text-[2.5rem] leading-[1] font-semibold tracking-[-0.04em] sm:text-[3.25rem]">Resume</h1>
            <p className="mt-3 text-[0.9375rem] text-muted-foreground">Updated {resumeUpdated}. One page, PDF.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild size="lg">
              <a href={resumePdf} download="Hamza-Khan-Resume.pdf">
                <Download /> Download PDF
              </a>
            </Button>
            <PrintButton />
          </div>
        </div>

        <article
          aria-label="Resume of Hamza Khan"
          className="rounded-2xl border border-border/80 bg-card px-6 py-8 shadow-soft sm:px-12 sm:py-12 lg:px-16 lg:py-14 print:rounded-none print:border-0 print:p-0 print:shadow-none print:[&_*]:leading-snug!"
        >
          <header className="border-b border-border/70 pb-6 print:pb-3">
            <p className="font-display text-[2rem] leading-none font-semibold tracking-[-0.03em] text-foreground sm:text-[2.5rem] print:text-[20pt]">
              {site.name}
            </p>
            <p className="mt-2 text-[1.0625rem] font-medium text-primary print:mt-1 print:text-[11pt]">{resume.headline}</p>
            <p className="mt-2 text-sm print:mt-1 print:text-[9pt]">{resume.location}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm print:mt-1.5 print:gap-x-4 print:gap-y-1 print:text-[8.3pt]">
              <ContactItem href={`mailto:${site.email}`} icon={<GmailIcon className="size-4" />}>
                {site.email}
              </ContactItem>
              <ContactItem href={site.phoneHref} icon={<PhoneIcon className="size-4" />}>
                {site.phone}
              </ContactItem>
              <ContactItem href={site.linkedin} icon={<LinkedInIcon className="size-4" />}>
                linkedin.com/in/hamza-khan-3a2b0024a
              </ContactItem>
              <ContactItem href={site.github} icon={<GitHubIcon className="size-4" />}>
                github.com/{site.githubHandle}
              </ContactItem>
            </ul>
          </header>

          <ResumeSection title="Summary">
            <p className="leading-relaxed">{resume.summary}</p>
          </ResumeSection>

          <ResumeSection title="Experience">
            <div className="space-y-6 print:space-y-1.5">
              {resume.experience.map((job) => (
                <div key={job.role} className="break-inside-avoid">
                  <Row
                    left={
                      <>
                        <span className="font-semibold text-foreground">{job.role}</span>, {job.org}
                        <span className="text-muted-foreground">. {job.meta}</span>
                      </>
                    }
                    right={job.dates}
                  />
                  <Bullets items={job.bullets} />
                </div>
              ))}
            </div>
          </ResumeSection>

          <ResumeSection title="Projects">
            <div className="space-y-5 print:space-y-1.5">
              {resume.projects.map((p) => (
                <div key={p.name} className="break-inside-avoid">
                  <p>
                    {p.href ? (
                      <Link href={p.href} className="font-semibold text-foreground hover:text-primary">
                        {p.name}
                      </Link>
                    ) : (
                      <span className="font-semibold text-foreground">{p.name}</span>
                    )}
                    <span className="text-muted-foreground">. {p.meta}</span>
                  </p>
                  <Bullets items={p.bullets} />
                </div>
              ))}
            </div>
          </ResumeSection>

          <ResumeSection title="Skills">
            <dl className="space-y-1.5 print:space-y-0.5">
              {resume.skills.map((s) => (
                <div key={s.group} className="grid gap-x-4 sm:grid-cols-[11rem_1fr] print:grid-cols-[9rem_1fr]">
                  <dt className="font-semibold text-foreground">{s.group}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
          </ResumeSection>

          <ResumeSection title="Education">
            <div className="space-y-2.5 print:space-y-1">
              {resume.education.map((e) => (
                <Row
                  key={e.title}
                  left={
                    <>
                      <span className="font-semibold text-foreground">{e.title}</span>, {e.org}
                      <span className="text-muted-foreground">. {e.note}</span>
                    </>
                  }
                  right={e.dates}
                />
              ))}
            </div>
          </ResumeSection>

          <ResumeSection title="Achievements">
            <div className="space-y-2.5 print:space-y-1">
              {resume.achievements.map((a) => (
                <Row key={a.text} left={a.text} right={a.date} />
              ))}
            </div>
          </ResumeSection>
        </article>

        <p className="mt-6 text-sm text-muted-foreground print:hidden">
          Prefer to talk? Email{" "}
          <a href={`mailto:${site.email}`} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            {site.email}
          </a>{" "}
          or see the <Link href="/work" className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">case studies</Link> for the
          detail behind each project.
        </p>
      </Container>
    </div>
  );
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-b border-border/70 py-6 text-[0.9375rem] last:border-b-0 last:pb-0 md:grid-cols-[9rem_1fr] md:gap-8 lg:grid-cols-[13rem_1fr] lg:gap-12 print:grid-cols-[6.5rem_1fr] print:gap-4 print:py-1.5 print:text-[8.6pt]">
      <h2 className="text-[0.9375rem] font-semibold text-primary print:text-[9.5pt]">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Row({ left, right }: { left: React.ReactNode; right: string }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <p className="leading-relaxed">{left}</p>
      <p className="shrink-0 text-sm text-muted-foreground tabular-nums print:text-[9pt]">{right}</p>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5 print:mt-1 print:space-y-0.5">
      {items.map((b) => (
        <li key={b} className="relative pl-4 leading-relaxed print:pl-3">
          <span aria-hidden className="absolute top-[0.65em] left-0 size-1.5 rounded-full bg-primary print:top-[0.5em] print:size-1" />
          {b}
        </li>
      ))}
    </ul>
  );
}

function ContactItem({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li>
      <a
        href={href}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
        className="inline-flex items-center gap-2 text-body transition-colors hover:text-primary"
      >
        {icon}
        {children}
      </a>
    </li>
  );
}
