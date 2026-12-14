import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Clock,
  Download,
  FileText,
  GraduationCap,
  MapPin,
  Quote,
  Trophy,
} from "lucide-react";

import { GitHubIcon, GmailIcon, LinkedInIcon, PhoneIcon, WhatsAppIcon } from "@/components/brand-icons";
import { Container, SectionHeading } from "@/components/container";
import { CopyEmail } from "@/components/copy-email";
import { MessageComposer } from "@/components/message-composer";
import { GitHubActivity } from "@/components/github-activity";
import { WorkExplorer } from "@/components/work-grid";
import { Button } from "@/components/ui/button";
import { EmailLink } from "@/components/email-link";
import { getProject, media, otherWork, projects } from "@/lib/projects";
import { resumePdf, resumeUpdated } from "@/lib/resume";
import { cn } from "@/lib/utils";
import { achievements, coreSkills, education, experience, now, site, skills } from "@/lib/site";

/** Smaller projects that have no case study, shown as a quiet list under the grid. */
export function AlsoBuilt({ headingLevel: H = "h3" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <section aria-labelledby="also-built" className="mt-12">
      <H id="also-built" className="text-sm font-medium text-muted-foreground">
        Also built
      </H>
      <ul className="mt-3 divide-y divide-border/70 border-y border-border/70">
        {otherWork.map((w) => (
          <li key={w.title}>
            <a
              href={w.href}
              target="_blank"
              rel="noreferrer"
              className="group grid gap-1 py-4 transition-colors sm:grid-cols-[12rem_1fr_auto] sm:items-baseline sm:gap-6"
            >
              <span className="font-display font-semibold tracking-tight text-foreground group-hover:text-primary">
                {w.title}
              </span>
              <span className="text-sm leading-relaxed text-body">
                {w.body} <span className="text-muted-foreground">{w.stack}.</span>
              </span>
              <ArrowUpRight className="hidden size-4 text-muted-foreground transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary sm:block" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-16 sm:py-20">
      <Container>
        <WorkExplorer
          heading="Selected work"
          headingId="work-title"
          intro="Seven shipped products: backend systems, product apps and websites. Each case study has a walkthrough, feature clips and the decisions behind the build."
          aside={
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              View all case studies <ArrowRight className="size-4" />
            </Link>
          }
        />
        <AlsoBuilt />
        <GitHubActivity />
      </Container>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-16 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading id="experience-title" title="Experience" className="mb-0 sm:mb-0">
            Two and a half years building backends for real businesses, most of them end to end: from the first
            conversation with the client to support after launch.
          </SectionHeading>
          <dl className="mt-8 divide-y divide-border/70 border-y border-border/70 text-sm">
            {[
              ["Based in", site.location],
              ["Clients in", "India and Germany"],
              ["Looking for", "Backend roles in B2B and fintech SaaS"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="text-right font-medium text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
          {now ? (
            <Link
              href={now.href}
              className="group mt-6 flex gap-3 rounded-xl border border-border/80 bg-card p-4 shadow-soft transition-colors hover:border-primary/40"
            >
              <span className="relative mt-1.5 flex size-2 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/50 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              <span className="text-sm">
                <span className="block text-muted-foreground">Now, {now.updated}</span>
                <span className="mt-0.5 block font-medium text-foreground group-hover:text-primary">{now.text}</span>
              </span>
            </Link>
          ) : null}
          <Link
            href="/resume"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Full history in my resume <ArrowRight className="size-4" />
          </Link>
        </div>

        <ol className="relative">
          {/* Timeline rail */}
          <span aria-hidden className="absolute top-3 bottom-3 left-[7px] w-px bg-border sm:left-[9px]" />
          {experience.map((role) => (
            <li key={role.title} className="relative pb-6 pl-7 last:pb-0 sm:pl-10">
              <span
                aria-hidden
                className={cn(
                  "absolute top-7 left-0 grid size-[15px] place-items-center rounded-full border-2 bg-background sm:size-[19px]",
                  role.current ? "border-success" : "border-border",
                )}
              >
                <span className={cn("size-1.5 rounded-full sm:size-2", role.current ? "bg-success" : "bg-border")} />
              </span>

              <article className="rounded-2xl border border-border/80 bg-card p-5 shadow-soft sm:p-8">
                <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold tracking-tight sm:text-[1.375rem]">{role.title}</h3>
                    <p className="mt-1 font-medium text-primary">{role.org}</p>
                  </div>
                  <div className="flex flex-col items-start gap-1.5 sm:items-end">
                    <span className="text-sm text-foreground tabular-nums">{role.period}</span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
                        role.current ? "bg-success/10 text-success" : "bg-secondary text-body",
                      )}
                    >
                      {role.current ? (
                        <span className="relative flex size-1.5">
                          <span className="absolute inline-flex size-full animate-ping rounded-full bg-success/60 motion-reduce:animate-none" />
                          <span className="relative inline-flex size-1.5 rounded-full bg-success" />
                        </span>
                      ) : null}
                      {role.status}
                    </span>
                  </div>
                </header>

                <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-body">
                  <div>
                    <dt className="sr-only">Type</dt>
                    <dd className="flex items-center gap-1.5">
                      <Briefcase aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                      {role.type}
                    </dd>
                  </div>
                  <div>
                    <dt className="sr-only">Location</dt>
                    <dd className="flex items-center gap-1.5">
                      <MapPin aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                      {role.place}
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 leading-relaxed text-foreground">{role.summary}</p>

                <ul className="mt-4 space-y-2.5">
                  {role.points.map((pt) => (
                    <li key={pt} className="relative pl-5 text-[0.9375rem] leading-relaxed text-body">
                      <span aria-hidden className="absolute top-[0.65em] left-0.5 size-1.5 rounded-full bg-primary/70" />
                      {pt}
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Stack">
                  {role.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-md border border-border/70 bg-background px-2 py-0.5 text-xs text-foreground/80"
                    >
                      {s}
                    </li>
                  ))}
                </ul>

                {role.projects?.length ? (
                  <div className="mt-7 border-t border-border/70 pt-6">
                    <h4 className="text-sm font-medium text-foreground">Case studies from this role</h4>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                      {role.projects.map((slug) => {
                        const project = getProject(slug);
                        if (!project) return null;
                        return (
                          <li key={slug}>
                            <Link
                              href={`/work/${slug}`}
                              className="group flex items-center gap-2.5 rounded-xl border border-border/70 bg-background p-1.5 pr-3 transition-colors hover:border-primary/40 hover:bg-accent"
                            >
                              <span className="relative aspect-[4/3] w-12 shrink-0 overflow-hidden rounded-lg bg-[#141414]">
                                <Image
                                  src={media(slug).poster}
                                  alt=""
                                  fill
                                  sizes="48px"
                                  className="object-cover object-left-top"
                                />
                              </span>
                              <span className="min-w-0 truncate text-sm font-medium text-foreground group-hover:text-primary">
                                {project.short}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ) : null}
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** Client quotes from the case studies. Renders nothing until at least one project has a testimonial. */
export function TestimonialsSection() {
  const quotes = projects.filter((p) => p.testimonial);
  if (!quotes.length) return null;
  return (
    <section aria-labelledby="testimonials-title" className="py-16 sm:py-20">
      <Container>
        <SectionHeading id="testimonials-title" title="What clients say" />
        <ul className="grid gap-3 sm:gap-4 md:grid-cols-2">
          {quotes.map((p) => (
            <li key={p.slug}>
              <figure className="flex h-full flex-col rounded-2xl border border-border/80 bg-card p-7 shadow-soft sm:p-8">
                <Quote aria-hidden className="size-6 text-primary" />
                <blockquote className="mt-3 flex-1 text-lg leading-relaxed text-foreground">
                  {p.testimonial!.quote}
                </blockquote>
                <figcaption className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-border/70 pt-5 text-sm">
                  <span>
                    <span className="block font-medium text-foreground">{p.testimonial!.name}</span>
                    <span className="block text-body">{p.testimonial!.role}</span>
                  </span>
                  <Link href={`/work/${p.slug}`} className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
                    {p.short} case study <ArrowRight className="size-4" />
                  </Link>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Case studies whose stack includes the skill, or any of the entries it is used through. */
function projectsUsing(skill: { name: string; via?: string[] }) {
  const names = [skill.name, ...(skill.via ?? [])];
  return projects.filter((p) => p.stack.some((s) => names.includes(s)));
}

export function SkillsSection() {
  return (
    <section aria-labelledby="skills-title" className="py-16 sm:py-20">
      <Container>
        <SectionHeading id="skills-title" title="Skills and education">
          Python and Django first, with the tools around them for testing, shipping and the occasional frontend.
        </SectionHeading>

        <div className="grid gap-3 sm:gap-4 lg:grid-cols-12">
          {/* Core stack */}
          <div id="skills" className="flex flex-col rounded-2xl border border-border/80 bg-card p-6 shadow-soft sm:p-8 lg:col-span-7">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-xl font-semibold tracking-tight">Core stack</h3>
              <p className="text-sm text-muted-foreground">Used in</p>
            </div>
            <ul className="mt-4 divide-y divide-border/70">
              {coreSkills.map((skill) => {
                const used = projectsUsing(skill);
                return (
                  <li key={skill.name} className="grid gap-2 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6">
                    <div className="min-w-0">
                      <p className="font-display font-semibold tracking-tight text-foreground">{skill.name}</p>
                      <p className="mt-0.5 text-sm text-body">{skill.note}</p>
                    </div>
                    <ul className="flex flex-wrap gap-1.5 sm:justify-end" aria-label={`Case studies using ${skill.name}`}>
                      {used.map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={`/work/${p.slug}`}
                            className="inline-block rounded-full border border-primary/20 bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                          >
                            {p.short}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
            <div className="mt-auto pt-4">
              <p className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5 text-sm text-body">
                Each tag opens the case study where the skill is used.
                <Link href="/work" className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
                  All case studies <ArrowRight className="size-4" />
                </Link>
              </p>
            </div>
          </div>

          {/* Everything else */}
          <div className="rounded-2xl bg-secondary/70 p-6 sm:p-8 lg:col-span-5">
            <h3 className="text-xl font-semibold tracking-tight">Toolbox</h3>
            <dl className="mt-5 space-y-5">
              {skills.map((s) => (
                <div key={s.group}>
                  <dt className="text-sm font-medium text-foreground">{s.group}</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {s.items.map((it) => (
                      <span
                        key={it}
                        className="rounded-md border border-border/70 bg-card px-2 py-0.5 text-[0.8125rem] text-foreground/85"
                      >
                        {it}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Education */}
          <div id="education" className="rounded-2xl border border-border/80 bg-card p-6 shadow-soft sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-accent text-primary">
                <GraduationCap aria-hidden className="size-5" />
              </span>
              <h3 className="text-xl font-semibold tracking-tight">Education</h3>
            </div>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2">
              {education.map((e) => (
                <li key={e.title} className="flex flex-col rounded-xl border border-border/70 bg-background p-5">
                  <p className="text-sm text-muted-foreground tabular-nums">{e.period}</p>
                  <h4 className="mt-2 font-display leading-snug font-semibold text-foreground">{e.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">{e.org}</p>
                  <p className="mt-auto pt-4">
                    <span className="inline-block rounded-full bg-secondary px-2.5 py-0.5 text-sm font-medium text-foreground tabular-nums">
                      {e.grade}
                    </span>
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Recognition */}
          <div className="flex flex-col rounded-2xl bg-inverse p-6 text-inverse-foreground sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-white/10 text-amber-300">
                <Trophy aria-hidden className="size-5" />
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-white">Recognition</h3>
            </div>
            <ol className="mt-6 flex-1 divide-y divide-white/10">
              {achievements.map((a) => (
                <li key={a.title} className="py-4 first:pt-0 last:pb-0">
                  <p className="text-sm text-white/55 tabular-nums">{a.date}</p>
                  <h4 className="mt-1 font-display leading-snug font-semibold text-white">{a.title}</h4>
                  <p className="mt-1 text-sm text-white/70">{a.org}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ContactSection() {
  const channels = [
    { label: "Phone", value: site.phone, action: "Call", href: site.phoneHref, icon: PhoneIcon },
    { label: "WhatsApp", value: site.phone, action: "Chat", href: site.whatsapp, icon: WhatsAppIcon },
    { label: "LinkedIn", value: site.name, action: "Connect", href: site.linkedin, icon: LinkedInIcon },
    { label: "GitHub", value: `@${site.githubHandle}`, action: "Follow", href: site.github, icon: GitHubIcon },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-16 sm:pt-20">
      <Container className="grid gap-3 sm:gap-4 lg:grid-cols-12">
        <div className="relative flex flex-col overflow-hidden rounded-2xl bg-brand p-7 text-white sm:p-12 lg:col-span-7">
          <div
            aria-hidden
            className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgb(255_255_255/0.5)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_left,black,transparent_70%)]"
          />
          <div className="relative flex flex-1 flex-col">
            <p className="inline-flex items-center gap-2 self-start rounded-full bg-white/10 px-3 py-1 text-sm text-white ring-1 ring-white/20">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300/70 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-300" />
              </span>
              {site.availability}
            </p>
            <h2
              id="contact-title"
              className="mt-6 max-w-[16ch] text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.035em] text-white sm:text-[3.25rem]"
            >
              Looking for a backend engineer?
            </h2>
            <p className="mt-4 max-w-[48ch] text-[1.0625rem] leading-relaxed text-indigo-100">
              Email is the quickest way to reach me. I&apos;m happy to walk through any of the code behind these
              projects on a call.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" variant="inverse">
                <EmailLink>
                  <GmailIcon className="!size-[18px]" /> Email me
                </EmailLink>
              </Button>
              <CopyEmail email={site.email} />
            </div>
            <p className="mt-3 text-sm break-all text-indigo-100/90">{site.email}</p>

            <div className="mt-auto pt-10">
            <dl className="grid gap-4 border-t border-white/15 pt-6 text-sm sm:grid-cols-2">
              <div>
                <dt className="flex items-center gap-2.5 text-indigo-200">
                  <MapPin aria-hidden className="size-4 shrink-0" /> Based in
                </dt>
                <dd className="pl-[26px] font-medium text-white">{site.location}, India</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2.5 text-indigo-200">
                  <Clock aria-hidden className="size-4 shrink-0" /> Time zone
                </dt>
                <dd className="pl-[26px] font-medium text-white">IST, UTC+5:30</dd>
              </div>
            </dl>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:gap-4 lg:col-span-5">
          <div className="flex flex-1 flex-col rounded-2xl border border-border/80 bg-card p-2 shadow-soft">
            <h3 className="px-4 pt-4 pb-2 text-sm font-medium text-muted-foreground">Or reach me on</h3>
            <ul className="flex flex-1 flex-col divide-y divide-border/70">
              {channels.map(({ label, value, action, href, icon: Icon }) => (
                <li key={label} className="flex flex-1">
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group flex w-full items-center gap-4 rounded-xl px-4 py-3.5 transition-colors hover:bg-secondary/60"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-background ring-1 ring-border/70">
                      <Icon className="size-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.8125rem] text-muted-foreground">{label}</span>
                      <span className="block truncate font-medium text-foreground">{value}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-body transition-colors group-hover:text-primary">
                      {action}
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={resumePdf}
            download="Hamza-Khan-Resume.pdf"
            className="group flex items-center gap-4 rounded-2xl bg-inverse p-5 text-inverse-foreground transition-colors hover:bg-inverse/90 sm:px-6"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10">
              <FileText aria-hidden className="size-5 text-white" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium text-white">Download my resume</span>
              <span className="block text-sm text-white/60">PDF, one page, updated {resumeUpdated}</span>
            </span>
            <Download aria-hidden className="size-5 shrink-0 text-white/70 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-soft sm:p-8 lg:col-span-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">Write me a message</h3>
              <p className="mt-2 leading-relaxed text-body">
                Prefer a form? Pick a topic, add a few lines, and it opens in your email app ready
                to send.
              </p>
            </div>
            <MessageComposer email={site.email} />
          </div>
        </div>
      </Container>
    </section>
  );
}
