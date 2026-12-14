"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { FileText, Menu, X } from "lucide-react";

import { GitHubIcon, GmailIcon, LinkedInIcon, PhoneIcon, WhatsAppIcon } from "@/components/brand-icons";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { EmailLink } from "@/components/email-link";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

type SectionId = (typeof nav)[number]["id"];

const platforms = [
  { label: "GitHub", href: site.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
  { label: "WhatsApp", href: site.whatsapp, Icon: WhatsAppIcon },
];

/** Which home-page section is under a line 40% down the viewport. Measured on every scroll, so jumps are exact. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let next: SectionId | null = null;
      for (const n of nav) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top <= line) next = n.id;
      }
      // At the very bottom the last section (Contact) may never reach the line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) next = "contact";
      setActive(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled]);

  return enabled ? active : null;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const onHome = pathname === "/";
  const section = useActiveSection(onHome);
  const current: SectionId | null = onHome ? section : pathname.startsWith("/work") ? "work" : null;
  const onResume = pathname === "/resume";
  const showProgress = pathname.startsWith("/work/") || onResume;

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // While the mobile menu is open: lock page scroll, close on Escape or when the screen grows to desktop.
  useEffect(() => {
    if (!open) return;
    // Lock the root element, not <body>: hiding body overflow shifts the page on mobile browsers.
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      root.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-300 print:hidden",
        // No backdrop-filter while the menu is open: it would trap the fixed menu inside the header.
        open
          ? "border-b border-border/70 bg-background"
          : scrolled
            ? "border-b border-border/70 bg-background/80 backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="group shrink-0 rounded-full" aria-label={`${site.name}, home`}>
          <Logo size={36} subtitle={site.role} subtitleClassName="hidden sm:block lg:hidden xl:block" />
        </Link>

        {/* Section links */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 rounded-full border border-border/70 bg-card/70 p-1 shadow-soft backdrop-blur">
            {nav.map((item) => {
              const isActive = current === item.id;
              return (
                <li key={item.id} className="relative">
                  {isActive ? (
                    <motion.span
                      layoutId="nav-pill"
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-inverse dark:bg-primary"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  ) : null}
                  <Link
                    href={item.href}
                    aria-current={isActive ? (onHome ? "location" : "page") : undefined}
                    className={cn(
                      "relative z-10 block rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                      isActive ? "text-inverse-foreground dark:text-primary-foreground" : "text-body hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Platforms and actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <ul
            aria-label="Profiles"
            className="flex items-center gap-0.5 rounded-full border border-border/70 bg-card/70 p-1 shadow-soft backdrop-blur"
          >
            {platforms.map(({ label, href, Icon }) => (
              <li key={label} className="group/tip relative">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-8 place-items-center rounded-full transition-colors duration-200 hover:bg-secondary/80 focus-visible:bg-secondary/80"
                >
                  <Icon className="size-[17px]" />
                </a>
                <span
                  role="tooltip"
                  className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 translate-y-1 rounded-md bg-inverse dark:bg-primary px-2 py-1 text-xs font-medium whitespace-nowrap text-inverse-foreground dark:text-primary-foreground opacity-0 shadow-lg transition-[opacity,transform] duration-150 group-focus-within/tip:translate-y-0 group-focus-within/tip:opacity-100 group-hover/tip:translate-y-0 group-hover/tip:opacity-100"
                >
                  {label}
                </span>
              </li>
            ))}
          </ul>
          <Button
            asChild
            size="sm"
            variant="outline"
            className={cn("h-9 rounded-full px-3.5", onResume && "border-primary/50 bg-accent text-accent-foreground")}
          >
            <Link href="/resume" aria-current={onResume ? "page" : undefined}>
              <FileText className="text-primary" /> Resume
            </Link>
          </Button>
          <Button asChild size="sm" className="h-9 rounded-full pr-4 pl-1.5">
            <EmailLink>
              <span className="grid size-6 place-items-center rounded-full bg-white">
                <GmailIcon className="!size-3.5" />
              </span>
              Email me
            </EmailLink>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle className="size-10" />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-border/70 bg-card text-foreground shadow-soft lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "menu"}
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.15 }}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Reading progress on long pages */}
      {showProgress ? (
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-primary"
        />
      ) : null}

      {/* Mobile menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-border/70 bg-background lg:hidden"
          >
            <nav aria-label="Main" className="flex min-h-full flex-col px-5 pt-4 pb-8">
              <ul className="divide-y divide-border/70">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i + 0.05, duration: 0.25 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-4 font-display text-2xl font-semibold tracking-tight",
                        current === item.id ? "text-primary" : "text-foreground",
                      )}
                    >
                      {item.label}
                      {current === item.id ? <span className="size-2 rounded-full bg-primary" aria-hidden /> : null}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Button asChild size="lg" variant="outline" className="rounded-xl">
                  <Link href="/resume" onClick={() => setOpen(false)}>
                    <FileText className="text-primary" /> Resume
                  </Link>
                </Button>
                <Button asChild size="lg" className="rounded-xl">
                  <EmailLink>
                    <span className="grid size-6 place-items-center rounded-full bg-white">
                      <GmailIcon className="!size-3.5" />
                    </span>
                    Email me
                  </EmailLink>
                </Button>
              </div>

              <div className="mt-auto pt-10">
                <p className="text-sm text-muted-foreground">Or reach me on</p>
                <ul className="mt-3 flex gap-2">
                  {[
                    { label: "Phone", href: site.phoneHref, Icon: PhoneIcon },
                    { label: "WhatsApp", href: site.whatsapp, Icon: WhatsAppIcon },
                    { label: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
                    { label: "GitHub", href: site.github, Icon: GitHubIcon },
                  ].map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                        aria-label={label}
                        className="grid size-12 place-items-center rounded-xl border border-border/80 bg-card shadow-soft"
                      >
                        <Icon className="size-5" />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-center gap-2 text-sm text-foreground">
                  <span className="size-2 rounded-full bg-success" aria-hidden />
                  {site.availability}
                </p>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
