import { Hero } from "@/components/home/hero";
import {
  ContactSection,
  ExperienceSection,
  SkillsSection,
  TestimonialsSection,
  WorkSection,
} from "@/components/home/sections";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site.url,
  mainEntity: {
    "@type": "Person",
    name: site.name,
    url: site.url,
    image: `${site.url}/hamza-khan.jpg`,
    jobTitle: "Python Backend Engineer",
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Thane", addressRegion: "Maharashtra", addressCountry: "IN" },
    knowsAbout: ["Python", "Django", "Django REST Framework", "FastAPI", "PostgreSQL", "DuckDB", "REST APIs", "WebSockets"],
    sameAs: [site.linkedin, site.github],
  },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <WorkSection />
      <ExperienceSection />
      <TestimonialsSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
