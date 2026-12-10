"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type { Shot } from "@/lib/projects";
import { cn } from "@/lib/utils";

/** Screenshot grid. Pressing a shot opens it full size; arrow keys move between shots. */
const noop = () => () => {};

export function Gallery({ shots }: { shots: Shot[] }) {
  // True only after hydration, so the portal never renders on the server.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + shots.length) % shots.length)),
    [shots.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prev;
    };
  }, [index, close, step]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {shots.map((s, i) => (
          <li key={s.src} className={cn(i === 0 && "col-span-2 lg:row-span-2")}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full overflow-hidden rounded-xl border border-border/80 bg-secondary text-left shadow-soft"
              aria-label={`Open screenshot: ${s.alt}`}
            >
              <span className="relative block aspect-video">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 50vw"}
                  className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {mounted
        ? createPortal(
      <AnimatePresence>
        {index !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Screenshot viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#18181b]/92 backdrop-blur-sm"
            onClick={close}
          >
            <div className="flex items-center justify-between px-4 py-3 text-sm text-white/80 sm:px-6">
              <span className="tabular-nums">
                {index + 1} of {shots.length}
              </span>
              <button
                type="button"
                autoFocus
                onClick={close}
                aria-label="Close"
                className="grid size-10 place-items-center rounded-lg text-white hover:bg-white/10"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16" onClick={(e) => e.stopPropagation()}>
              <motion.figure
                key={shots[index].src}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-6xl"
              >
                <div className="relative aspect-video overflow-hidden rounded-xl">
                  <Image src={shots[index].src} alt={shots[index].alt} fill sizes="100vw" className="object-contain" />
                </div>
                <figcaption className="mt-3 text-center text-sm text-white/80">{shots[index].alt}</figcaption>
              </motion.figure>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous screenshot"
                className="absolute left-2 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-4"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next screenshot"
                className="absolute right-2 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-4"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
