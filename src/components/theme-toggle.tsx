"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

import { cn } from "@/lib/utils";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const isDark = () => document.documentElement.classList.contains("dark");

export function setTheme(dark: boolean) {
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
}

/** Switches between the light and dark themes and remembers the choice. */
export function ThemeToggle({ className, withLabel = false }: { className?: string; withLabel?: boolean }) {
  // On the server the theme is unknown; the icons swap with CSS, so the markup is the same either way.
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  const label = dark ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button
      type="button"
      onClick={() => setTheme(!dark)}
      aria-label={withLabel ? undefined : label}
      title={label}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-border/70 bg-card/70 text-foreground shadow-soft transition-colors hover:border-foreground/25",
        withLabel ? "h-11 px-4 text-sm font-medium" : "size-9",
        className,
      )}
    >
      <Sun aria-hidden className="hidden size-[17px] dark:block" />
      <Moon aria-hidden className="size-[17px] dark:hidden" />
      {withLabel ? <span>{dark ? "Light theme" : "Dark theme"}</span> : null}
    </button>
  );
}
