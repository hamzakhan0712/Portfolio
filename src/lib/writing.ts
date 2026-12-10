/**
 * Posts in src/content/writing. A draft is visible while developing (npm run dev) and left out of
 * production builds, so a post can be reviewed before it goes live: set draft to false to publish.
 */
export type Post = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, shown as the publish date. */
  date: string;
  minutes: number;
  tags: string[];
  draft?: boolean;
  /** Case study the post is drawn from, if any. */
  project?: string;
};

export const allPosts: Post[] = [
  {
    slug: "modelling-beds-not-flats",
    title: "Modelling beds, not flats, in Django",
    description:
      "How making the bed the unit of rent kept a co-living platform simple: separate models, contracts inside one transaction, and invitations that hold a bed.",
    date: "2026-12-10",
    minutes: 5,
    tags: ["Django", "Data modelling", "PostgreSQL"],
    draft: true,
    project: "coliving-platform",
  },
];

const showDrafts = process.env.NODE_ENV !== "production";

export const posts = allPosts
  .filter((p) => showDrafts || !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
