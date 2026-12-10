# hamza.social

Portfolio of Hamza Khan, Python backend engineer in Thane, Mumbai.

## Stack

- **Next.js 16** (App Router, Cache Components, every page prerendered)
- **TypeScript**
- **Tailwind CSS v4**, with the design tokens in `src/app/globals.css`
- **shadcn/ui** conventions (`components.json`, `src/components/ui`)
- **Motion** for the hero load sequence, the mobile menu and the screenshot viewer
- **MDX** for case study write-ups (`src/content/work/*.mdx`)
- **Lucide** icons
- **Vercel** hosting, **GitHub Actions** for lint, type-check and build

## Design

Premium minimalism on an asymmetric bento grid, colour split 60-30-10:

| Role | Hex |
| --- | --- |
| Background | `#FAFAF9` |
| Secondary surface | `#E7E5E4` |
| Accent / hover / tint | `#4F46E5` / `#4338CA` / `#EEF2FF` |
| Heading / body / muted text | `#18181B` / `#52525B` / `#71717A` |
| Borders | `#D6D3D1` |
| Success / error | `#15803D` / `#DC2626` |

Type: Geist Sans for headings, Inter for body, JetBrains Mono for code.

## Content

- `src/lib/site.ts`: profile, contact, experience, skills, education
- `src/lib/projects.ts`: case study metadata, gallery captions and feature clips
- `src/content/work/<slug>.mdx`: the long-form write-up for each case study
- `public/work/<slug>/`: poster, preview, walkthrough, captions, gallery and feature clips

To add a case study, add an entry to `projects` in `src/lib/projects.ts`, an MDX file with the same slug, and the media folder.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```
