import type { Metadata } from "next";

import { Container } from "@/components/container";
import { GitHubActivity } from "@/components/github-activity";
import { AlsoBuilt } from "@/components/home/sections";
import { WorkExplorer } from "@/components/work-grid";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies by Hamza Khan: an analytics engine, a co-living property platform, a call-center CRM, a GST billing app and websites for industrial suppliers.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="relative isolate pt-10 sm:pt-16">
      <div aria-hidden className="dot-grid fade-mask absolute inset-x-0 top-0 -z-10 h-[420px]" />
      <Container>
        <WorkExplorer
          heading="Work"
          headingLevel="h1"
          intro="Backends, product apps and websites built for businesses in India and Germany. Each case study has a walkthrough video, short feature clips and the decisions behind the build."
        />
        <AlsoBuilt headingLevel="h2" />
        <GitHubActivity headingLevel="h2" />
      </Container>
    </div>
  );
}
