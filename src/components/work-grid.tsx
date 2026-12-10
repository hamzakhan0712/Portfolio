"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";

import { ProjectTile, type TileVariant } from "@/components/project-tile";
import { categories, projects, type Category, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

type Filter = "all" | Category;

/** Layout for "All": a featured row, two backend systems side by side, then four compact tiles. */
const allLayout: { slug: string; variant: TileVariant; span: string }[] = [
  { slug: "novem", variant: "feature", span: "md:col-span-12" },
  { slug: "coliving-platform", variant: "standard", span: "md:col-span-6" },
  { slug: "call-center-crm", variant: "standard", span: "md:col-span-6" },
  { slug: "sk-trading-billing", variant: "compact", span: "sm:col-span-1 md:col-span-6 lg:col-span-3" },
  { slug: "sk-trading-web", variant: "compact", span: "sm:col-span-1 md:col-span-6 lg:col-span-3" },
  { slug: "taj-metals", variant: "compact", span: "sm:col-span-1 md:col-span-6 lg:col-span-3" },
  { slug: "logxivia", variant: "compact", span: "sm:col-span-1 md:col-span-6 lg:col-span-3" },
];

const bySlug = new Map(projects.map((p) => [p.slug, p]));

function itemsFor(filter: Filter): { project: Project; variant: TileVariant; span: string }[] {
  if (filter === "all") {
    return allLayout.map((l) => ({ ...l, project: bySlug.get(l.slug)! }));
  }
  const list = projects.filter((p) => p.tags.includes(filter));
  // Filtered views use an even grid: two or three across, depending on how many there are.
  const span = list.length % 3 === 0 ? "md:col-span-6 lg:col-span-4" : "md:col-span-6";
  return list.map((project) => ({ project, variant: "standard" as const, span }));
}

export function WorkFilters({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  const options: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All", count: projects.length },
    ...categories.map((c) => ({
      id: c.id,
      label: c.label,
      count: projects.filter((p) => p.tags.includes(c.id)).length,
    })),
  ];
  return (
    <div
      role="group"
      aria-label="Filter projects"
      className="flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-border/70 bg-card/70 p-1 shadow-soft [scrollbar-width:none]"
    >
      {options.map((o) => {
        const active = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.id)}
            className={cn(
              "relative shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-200",
              active ? "text-inverse-foreground dark:text-primary-foreground" : "text-body hover:text-foreground",
            )}
          >
            {active ? (
              <motion.span
                layoutId="work-filter"
                aria-hidden
                className="absolute inset-0 rounded-full bg-inverse dark:bg-primary"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            ) : null}
            <span className="relative z-10 flex items-center gap-1.5">
              {o.label}
              <span
                className={cn(
                  "rounded-full px-1.5 text-[0.6875rem] tabular-nums",
                  active ? "bg-white/20 text-inverse-foreground dark:text-primary-foreground" : "bg-secondary text-body",
                )}
              >
                {o.count}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function WorkGrid({ filter, tileHeading }: { filter: Filter; tileHeading: "h2" | "h3" }) {
  const items = itemsFor(filter);
  return (
    <LayoutGroup>
      <p className="sr-only" aria-live="polite">
        Showing {items.length} {items.length === 1 ? "project" : "projects"}
      </p>
      <motion.ul layout className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map(({ project, variant, span }) => (
            <motion.li
              key={`${project.slug}-${variant}`}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className={cn("col-span-1 sm:col-span-2", span)}
            >
              <ProjectTile project={project} variant={variant} headingLevel={tileHeading} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}

/** Header with filters, the grid, and the list of smaller projects. */
export function WorkExplorer({
  heading,
  intro,
  headingLevel = "h2",
  headingId,
  aside,
}: {
  heading: string;
  intro: React.ReactNode;
  headingLevel?: "h1" | "h2";
  headingId?: string;
  aside?: React.ReactNode;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const H = headingLevel;
  return (
    <>
      <div className="mb-8 flex flex-col gap-6 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <H
            id={headingId}
            className={cn(
              "font-semibold",
              H === "h1"
                ? "text-[2.75rem] leading-[1] tracking-[-0.04em] sm:text-[4rem]"
                : "text-[2rem] leading-[1.1] tracking-[-0.03em] sm:text-[2.5rem]",
            )}
          >
            {heading}
          </H>
          <div className="mt-3 text-[1.0625rem] leading-relaxed text-body">{intro}</div>
        </div>
        <div className="flex flex-col items-start gap-3 lg:items-end">
          <WorkFilters value={filter} onChange={setFilter} />
          {aside}
        </div>
      </div>
      <WorkGrid filter={filter} tileHeading={headingLevel === "h1" ? "h2" : "h3"} />
    </>
  );
}
