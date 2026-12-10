import Link from "next/link";

import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <div className="max-w-xl">
        <p className="font-mono text-sm text-primary">404</p>
        <h1 className="mt-3 text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3.25rem]">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-lg leading-relaxed">
          The link may be old, or the address mistyped. The case studies and contact details are on the home page.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/">Go to the home page</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/work">See all work</Link>
          </Button>
        </div>
      </div>
    </Container>
  );
}
