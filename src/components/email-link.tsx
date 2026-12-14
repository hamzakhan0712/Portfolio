"use client";

import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { Check } from "lucide-react";

import { site } from "@/lib/site";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { subject?: string };

/**
 * An "Email me" link that always does something. A mailto link alone does nothing when the
 * visitor has no mail app set up (common with webmail on Windows), so a click also copies the
 * address and says so for a few seconds, while still opening the mail app if there is one.
 */
export function EmailLink({ subject, children, onClick, ...props }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(t);
  }, [copied]);

  const href = `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

  return (
    <a
      {...props}
      href={href}
      title={props.title ?? site.email}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        navigator.clipboard
          ?.writeText(site.email)
          .then(() => setCopied(true))
          .catch(() => {});
      }}
    >
      {copied ? (
        <>
          <Check className="!size-[18px]" />
          <span aria-live="polite">Email copied</span>
        </>
      ) : (
        children
      )}
    </a>
  );
}
