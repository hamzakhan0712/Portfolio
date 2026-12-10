"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

import { media, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export type TileVariant = "feature" | "standard" | "compact";

/**
 * A project in the work grid. The screenshot sits in a stone frame like an app window;
 * its short preview clip plays only while the pointer or keyboard focus is on the tile.
 */
export function ProjectTile({
  project,
  variant,
  headingLevel = "h3",
  className,
}: {
  project: Project;
  variant: TileVariant;
  /** h2 when the grid sits directly under the page's h1, as on /work. */
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const Heading = headingLevel;
  const m = media(project.slug);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.currentTime = 0;
    v.play()
      .then(() => setPlaying(true))
      .catch(() => {});
  };
  const stop = () => {
    video.current?.pause();
    setPlaying(false);
  };

  const feature = variant === "feature";
  const compact = variant === "compact";

  const frame = (
    <div
      className={cn(
        "relative overflow-hidden bg-secondary/70",
        feature ? "px-6 pt-6 sm:px-8 sm:pt-8 lg:order-2 lg:h-full lg:pt-10 lg:pr-0 lg:pl-10" : "px-4 pt-4 sm:px-5 sm:pt-5",
      )}
    >
      {/* Faint dot texture behind the window */}
      <div aria-hidden className="dot-grid absolute inset-0 opacity-60" />
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden border border-b-0 border-black/10 bg-[#141414] shadow-[0_-1px_0_rgb(255_255_255/0.6)_inset,0_12px_32px_-12px_rgb(24_24_27/0.35)] transition-transform duration-500 ease-out group-hover:-translate-y-1",
          feature ? "rounded-tl-xl lg:aspect-auto lg:h-full" : "rounded-t-xl",
        )}
      >
        <Image
          src={m.poster}
          alt=""
          fill
          sizes={feature ? "(min-width: 1024px) 55vw, 100vw" : compact ? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className={cn("object-cover object-left-top transition-opacity duration-300", playing && "opacity-0")}
        />
        <video
          ref={video}
          src={m.preview}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          className={cn(
            "absolute inset-0 size-full object-cover object-left-top transition-opacity duration-300",
            playing ? "opacity-100" : "opacity-0",
          )}
        />
      </div>
    </div>
  );

  return (
    <Link
      href={`/work/${project.slug}`}
      onPointerEnter={start}
      onPointerLeave={stop}
      onFocus={start}
      onBlur={stop}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft transition-[box-shadow,border-color] duration-300 hover:border-primary/35 hover:shadow-lift focus-visible:outline-offset-4",
        feature && "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]",
        className,
      )}
    >
      {frame}

      <div
        className={cn(
          "flex flex-1 flex-col",
          feature ? "p-6 sm:p-8 lg:order-1 lg:p-10" : compact ? "p-5" : "p-6",
        )}
      >
        <p className="text-[0.8125rem] text-muted-foreground">{project.kind}</p>
        <Heading
          className={cn(
            "mt-1.5 font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary",
            feature ? "text-2xl leading-tight sm:text-[2rem]" : compact ? "text-[1.0625rem]" : "text-xl",
          )}
        >
          {feature ? project.title : project.short}
        </Heading>
        <p
          className={cn(
            "mt-2 leading-relaxed text-body",
            feature ? "max-w-[52ch] text-[0.9375rem] sm:text-base" : "text-sm",
          )}
        >
          {compact ? project.tagline : project.summary}
        </p>

        {feature ? (
          <dl className="mt-6 grid grid-cols-3 gap-2">
            {project.facts.map((f) => (
              <div key={f.label} className="rounded-xl border border-border/70 bg-background px-3 py-3">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    {f.value}
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug text-body">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className={cn("mt-auto", feature ? "pt-7" : "pt-5")}>
          {compact ? null : (
            <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
              {project.stack.slice(0, feature ? 6 : 4).map((s) => (
                <li
                  key={s}
                  className="rounded-md border border-border/70 bg-background px-2 py-0.5 text-xs text-foreground/80"
                >
                  {s}
                </li>
              ))}
            </ul>
          )}
          <div
            className={cn(
              "flex items-center justify-between border-t border-border/70 pt-4 text-sm",
              compact ? "" : "mt-5",
            )}
          >
            <span className="text-muted-foreground">{project.roleShort}</span>
            <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-foreground transition-colors group-hover:text-primary">
              Case study
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
