# hamza.social

Portfolio of Hamza Khan, Python backend engineer in Thane, Mumbai.

## Stack

- **Next.js 16** (App Router, Cache Components, every page prerendered)
- **TypeScript**
- **Tailwind CSS v4**, with the design tokens in `src/app/globals.css`
- **shadcn/ui** conventions (`components.json`, `src/components/ui`)
- **Motion** for the hero load sequence, the mobile menu and the screenshot viewer
- **MDX** for case studies (`src/content/work`) and posts (`src/content/writing`)
- **Lucide** icons
- **Vercel** hosting with Vercel Analytics and Speed Insights
- **GitHub Actions** for lint, type-check, build and Playwright browser tests

## Design

Premium minimalism on an asymmetric bento grid, colour split 60-30-10, with a light and a dark theme.

| Role | Light | Dark |
| --- | --- | --- |
| Background | `#FAFAF9` | `#111113` |
| Secondary surface | `#E7E5E4` | `#27272B` |
| Accent (buttons, links) | `#4F46E5` | `#8B93FF` |
| Brand panels (white text) | `#4F46E5` | `#4F46E5` |
| Heading / body / muted text | `#18181B` / `#52525B` / `#66666E` | `#F4F4F5` / `#B4B4BD` / `#8E8E98` |
| Borders | `#D6D3D1` | `#2E2E33` |
| Success / error | `#166534` / `#DC2626` | `#4ADE80` / `#F87171` |

Type: Geist Sans for headings, Inter for body, JetBrains Mono for code. The theme follows the device on the first
visit; the toggle in the header remembers a choice. Printing always uses the light palette.

## Content

| What | Where |
| --- | --- |
| Profile, contact, experience, skills, education, the "Now" note | `src/lib/site.ts` |
| Case study data, gallery captions, feature clips | `src/lib/projects.ts` |
| Case study write-ups | `src/content/work/<slug>.mdx` |
| Case study media | `public/work/<slug>/` |
| Posts | `src/lib/writing.ts` and `src/content/writing/<slug>.mdx` |
| Resume page and PDF | `src/lib/resume.ts`, `public/Hamza-Khan-Resume.pdf` |

**Add a case study:** an entry in `projects`, an MDX file with the same slug, and the media folder.

**Add results or a client quote:** fill `outcomes` or `testimonial` on the project in `src/lib/projects.ts`. A
"Results" section then appears on that case study, and quotes also appear on the home page under "What clients say".
Both stay hidden while empty. Only use real numbers, and quotes the client has agreed to.

**Publish a post:** posts marked `draft: true` show only in `npm run dev`. Set `draft: false` (and the real date) to
publish; the Writing link in the footer and the sitemap entries appear once there is at least one published post.

**GitHub activity:** the three most recently updated public repositories with a description, fetched at build time
and refreshed daily. If GitHub cannot be reached, the section is left out.

## Videos

Walkthroughs and clips are served from `public/work` by default. To move them to Cloudflare R2:

1. Create a bucket and run `npx wrangler login`.
2. `R2_BUCKET=<bucket> npm run media:upload` uploads every `.mp4` with the same paths.
3. Make the bucket public (or give it a custom domain), set `NEXT_PUBLIC_MEDIA_URL` to that URL in Vercel and redeploy.
   Images and captions stay on the site; the Content-Security-Policy allows the media origin automatically.
4. Once the live site plays the videos from R2, the `.mp4` files can be removed from the repository.

## Environment variables

| Name | Needed | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_MEDIA_URL` | No | Base URL for videos hosted outside the repository |
| `GITHUB_TOKEN` | No | Raises the GitHub API rate limit for the activity section (no scopes needed) |

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
npm run test:e2e   # browser tests against the build; run `npm run build` first
```

Old addresses from the previous static site (`/resume.html`, `/work/<slug>.html`, `/index.html`) redirect
permanently to the new pages.
