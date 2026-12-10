"use client";

import { useState } from "react";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { composeMailto } from "@/lib/compose-mailto";
import { cn } from "@/lib/utils";

const topics = ["A full-time role", "A freelance project", "Something else"] as const;

/**
 * A short form that writes the email for the visitor and opens it in their own mail app.
 * Nothing is sent or stored by the site, so there is no server, spam filter or privacy notice to run.
 */
export function MessageComposer({ email }: { email: string }) {
  const [topic, setTopic] = useState<(typeof topics)[number]>(topics[0]);
  const [opened, setOpened] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        window.location.href = composeMailto(email, {
          topic,
          name: String(data.get("name") ?? ""),
          company: String(data.get("company") ?? ""),
          message: String(data.get("message") ?? ""),
        });
        setOpened(true);
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-medium text-foreground">I&apos;m reaching out about</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {topics.map((t) => (
            <label
              key={t}
              className={cn(
                "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                topic === t
                  ? "border-primary bg-accent font-medium text-accent-foreground"
                  : "border-border/80 bg-background text-body hover:border-foreground/25",
              )}
            >
              <input
                type="radio"
                name="topic"
                value={t}
                checked={topic === t}
                onChange={() => setTopic(t)}
                className="sr-only"
              />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Your name" name="name" autoComplete="name" required />
      <Field label="Company" name="company" autoComplete="organization" optional />

      <label className="block sm:col-span-2">
        <span className="text-sm font-medium text-foreground">Message</span>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="A few lines about the role or the project."
          className="mt-1.5 block w-full resize-y rounded-xl border border-input bg-background px-3.5 py-2.5 text-[0.9375rem] text-foreground placeholder:text-muted-foreground focus-visible:border-primary"
        />
      </label>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {opened
            ? "Your email app should now be open with the message ready to send."
            : "Opens your email app with the message written. Nothing is stored here."}
        </p>
        <Button type="submit" size="lg" className="shrink-0">
          <Send /> Write the email
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  autoComplete,
  required,
  optional,
}: {
  label: string;
  name: string;
  autoComplete: string;
  required?: boolean;
  optional?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground">
        {label}
        {optional ? <span className="font-normal text-muted-foreground"> (optional)</span> : null}
      </span>
      <input
        name={name}
        autoComplete={autoComplete}
        required={required}
        className="mt-1.5 block h-11 w-full rounded-xl border border-input bg-background px-3.5 text-[0.9375rem] text-foreground focus-visible:border-primary"
      />
    </label>
  );
}
