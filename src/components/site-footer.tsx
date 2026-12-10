import Link from "next/link";

import { GitHubIcon, GmailIcon, LinkedInIcon, PhoneIcon, WhatsAppIcon } from "@/components/brand-icons";
import { Container } from "@/components/container";
import { BackToTop, FooterCta } from "@/components/footer-extras";
import { Logo } from "@/components/logo";
import { projects } from "@/lib/projects";
import { now, site } from "@/lib/site";
import { posts } from "@/lib/writing";

const profiles = [
  { label: "GitHub", href: site.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
  { label: "WhatsApp", href: site.whatsapp, Icon: WhatsAppIcon },
];

export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="mt-14 print:hidden">
      <FooterCta />

      <div className="mt-10 border-t border-border/80 bg-muted">
        <Container className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[1.35fr_1fr_0.8fr_1.15fr] lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 max-w-sm lg:col-span-1">
            <Link href="/" className="group inline-flex rounded-full" aria-label={`${site.name}, home`}>
              <Logo size={44} subtitle={site.role} />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-body">
              Django and FastAPI systems for businesses in India and Germany: the data model, the APIs and the rules
              that keep them correct.
            </p>
            <p className="mt-5 inline-flex items-start gap-2 text-sm text-foreground">
              <span className="relative mt-1.5 flex size-2 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-success/50 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-success" />
              </span>
              {site.availability}
            </p>
            {now ? (
              <p className="mt-2 text-sm text-body">
                Now:{" "}
                <Link href={now.href} className="text-foreground underline-offset-4 hover:text-primary hover:underline">
                  {now.text}
                </Link>
              </p>
            ) : null}
            <ul className="mt-6 flex gap-2" aria-label="Profiles">
              {profiles.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    title={label}
                    className="grid size-10 place-items-center rounded-xl border border-border/80 bg-card shadow-soft transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-foreground/25"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterColumn title="Case studies">
            {projects.map((p) => (
              <FooterLink key={p.slug} href={`/work/${p.slug}`}>
                {p.short}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Site">
            <FooterLink href="/">Home</FooterLink>
            <FooterLink href="/work">Work</FooterLink>
            {posts.length ? <FooterLink href="/writing">Writing</FooterLink> : null}
            <FooterLink href="/#experience">Experience</FooterLink>
            <FooterLink href="/#skills">Skills</FooterLink>
            <FooterLink href="/#education">Education</FooterLink>
            <FooterLink href="/#contact">Contact</FooterLink>
            <FooterLink href="/resume">Resume</FooterLink>
          </FooterColumn>

          <FooterColumn title="Get in touch" className="col-span-2 sm:col-span-1">
            <ContactLink href={`mailto:${site.email}`} icon={<GmailIcon className="size-[18px]" />} label="Email">
              {site.email}
            </ContactLink>
            <ContactLink href={site.phoneHref} icon={<PhoneIcon className="size-[18px]" />} label="Phone">
              {site.phone}
            </ContactLink>
            <ContactLink href={site.whatsapp} icon={<WhatsAppIcon className="size-[18px]" />} label="WhatsApp">
              Message me
            </ContactLink>
            <li className="pt-2 text-sm text-muted-foreground">
              {site.location}, India. IST, UTC+5:30.
            </li>
          </FooterColumn>
        </Container>

        <div className="border-t border-border/70">
          <Container className="flex flex-col gap-4 py-6 text-[0.8125rem] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {site.name}. Built with Next.js, Tailwind CSS and Motion.{" "}
              <a href={site.source} className="underline-offset-4 hover:text-foreground hover:underline" target="_blank" rel="noreferrer">
                Source on GitHub
              </a>
            </p>
            <BackToTop />
          </Container>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <p className="font-display text-sm font-semibold text-foreground">{title}</p>
      <ul className="mt-4 space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-body transition-colors hover:text-primary">
        {children}
      </Link>
    </li>
  );
}

function ContactLink({
  href,
  icon,
  label,
  children,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
        className="group flex items-center gap-3"
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border/80 bg-card">{icon}</span>
        <span className="min-w-0">
          <span className="block text-xs text-muted-foreground">{label}</span>
          <span className="block truncate font-medium text-foreground transition-colors group-hover:text-primary">
            {children}
          </span>
        </span>
      </a>
    </li>
  );
}
