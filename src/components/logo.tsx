import Image from "next/image";

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The site mark: Hamza's face in a ring, followed by the name. */
export function Logo({
  size = 32,
  showName = true,
  subtitle,
  subtitleClassName = "hidden sm:block",
  className,
}: {
  size?: number;
  showName?: boolean;
  subtitle?: string;
  subtitleClassName?: string;
  className?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span
        className="relative shrink-0 overflow-hidden rounded-full bg-[#141414] ring-1 ring-black/10 ring-offset-2 ring-offset-background transition-[box-shadow] duration-200 group-hover:ring-2 group-hover:ring-primary"
        style={{ width: size, height: size }}
      >
        <Image src="/hamza-khan-logo.jpg" alt="" width={size * 2} height={size * 2} loading="eager" className="size-full object-cover" />
      </span>
      {showName ? (
        <span className="flex flex-col leading-tight">
          <span className="font-display text-[0.9375rem] font-semibold tracking-tight text-foreground">{site.name}</span>
          {subtitle ? <span className={cn("text-[0.75rem] text-muted-foreground", subtitleClassName)}>{subtitle}</span> : null}
        </span>
      ) : null}
    </span>
  );
}
