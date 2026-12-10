"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";

type ClipItem = { name: string; title: string; src: string; poster: string; portrait?: boolean };

/** Short feature clips. Each plays only when the reader presses it. */
export function Clips({ clips }: { clips: ClipItem[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {clips.map((c) => (
        <li key={c.name} className={cn(c.portrait && "sm:row-span-2")}>
          <Clip clip={c} />
        </li>
      ))}
    </ul>
  );
}

function Clip({ clip }: { clip: ClipItem }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft">
      <div className={cn("relative bg-[#141414]", clip.portrait ? "flex-1" : "aspect-video")}>
        <video
          ref={ref}
          src={clip.src}
          poster={clip.poster}
          preload="none"
          playsInline
          muted
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          className={cn("absolute inset-0 size-full", clip.portrait ? "object-contain" : "object-cover")}
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={`${playing ? "Pause" : "Play"} clip: ${clip.title}`}
          className="absolute inset-0 grid place-items-center focus-visible:outline-offset-[-4px]"
        >
          <span
            className={cn(
              "grid size-12 place-items-center rounded-full bg-white/95 text-foreground shadow-lg transition-[opacity,transform] duration-200 group-hover:scale-105",
              playing ? "opacity-0 group-hover:opacity-100" : "opacity-100",
            )}
          >
            {playing ? <Pause className="size-5" /> : <Play className="ml-0.5 size-5 fill-current" />}
          </span>
        </button>
      </div>
      <figcaption className="px-4 py-3 text-sm font-medium text-foreground">{clip.title}</figcaption>
    </figure>
  );
}
