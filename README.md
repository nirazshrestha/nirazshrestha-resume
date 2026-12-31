# Niraz Shrestha · Developer portfolio

A statically generated Next.js App Router site and printable résumé. The portfolio uses React, strict TypeScript, Tailwind CSS, Lucide React, Motion springs and Zod. The transparent glass knot is a generated WebP with CSS depth and pointer movement. It needs no WebGL or runtime image service beyond Next image optimization. Fonts ship locally. No account, database, tracking scripts or CMS is required.

## Run locally

Use Node.js 24 LTS or newer with npm. Development was verified with Node 26.

```sh
npm ci
npm run dev
```

Visit [localhost](http://localhost:3000). For an optimized preview run `npm run build` followed by `npm start`.

## Architecture

```text
public/
  knot.webp
  documents/                  optional resume.pdf
src/
  app/                        layout, static home, icon, sitemap, robots
  components/
    layout/                   sticky header and mobile navigation
    sections/                 hero, optional sections and project details
    ui/                       links, clipboard and print controls
    animations/               cursor and background
  config/                     canonical origin and indexing policy
  data/                       resume.ts
  types/                      schema and inferred types
  hooks/                      pointer events and viewport observer
  lib/                        visible sections in reading order
  styles/                     tokens, global, hero, effects, content and print
tests/
  unit/                       Vitest
  e2e/                        Playwright
```

The server parses the content during static generation. It passes rendered controls and visible link labels into the header. Only the menu, pointer, clipboard and print controls require client components. Native details elements keep project information accessible without JavaScript. Print CSS reuses the same section markup.

## Edit the résumé

1. Edit [src/data/resume.ts](src/data/resume.ts). The summary, interests and objective are draft copy. Review the skills carried over from the original HTML. The GitHub URL comes from the repository remote. Verify public access before publishing.
2. Replace the preview email, set `contact.placeholder` to false and supply an optional location and LinkedIn profile. Use the social label LinkedIn for its compact icon. Omit missing values. External links require HTTPS and cannot contain credentials.
3. Add only verified history. Empty arrays hide sections automatically. Use the field names in [the schema](src/types/resume.ts). For example, an experience record uses this shape.

```ts
{
  company: "Company name",
  title: "Role",
  duration: "Start – End",
  location: "Location",
  responsibilities: ["Responsibility"],
  achievements: [],
  technologies: ["Technology"]
}
```

4. Use the eight supported skill group names in `skillGroups`. Add projects with a title and description. Optional fields include problem, contribution, outcome, technologies, github, demo and image. Place images under public and use paths such as `/work/screen.webp`. Use `personal.photo` for a portrait.
5. Rebuild after editing. Download Resume opens the browser print dialog by default. Choose A4 and Save as PDF with browser headers and footers disabled. To serve a file directly, create `public/documents/resume.pdf` and rebuild. Refresh this file after each content change. Printing the page still uses the live data.

## Theme and interaction

Change colors, easing, dimensions and spacing in [tokens.css](src/styles/tokens.css). Fonts are registered in the root layout. The hero uses Bricolage Grotesque, body copy uses Geist and labels use Geist Mono. Adjust spring constants in CursorGlow, movement ratios in usePointer and hover radii in effects.css. Keep the native cursor, focus outline and reduced motion rules. The hero uses next/image with high priority. Optional images use lazy loading.

## Verification

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run e2e
npx prettier --check .
```

Playwright starts the production build on 127.0.0.1 port 3131 or reuses a running server. Restart any old server after rebuilding. Chrome is the default. For bundled Chromium run `npx playwright install chromium` then `PLAYWRIGHT_CHANNEL=chromium npm run e2e`. Inspect screenshots and the A4 sample under test-results. Tests cover 320, 375, 425, 768, 1024, 1280, 1440 and 1920 CSS pixels. Update content-specific test expectations if removing the featured project or skills. Use `npm run format` to apply Prettier.

With npm start running on port 3000, run the mobile audit.

```sh
npx lighthouse http://localhost:3000 --chrome-flags="--headless" --output=html --output-path=/tmp/portfolio.html
```

Local production preview in Chrome scored 98 performance, 100 accessibility, 100 best practices and 66 SEO. The crawlability check fails by design while noindex is active. LCP was 2.5 s, FCP 0.8 s, total blocking time 0 ms and CLS 0. Recheck the approved production URL against the 95+ targets. Lab results vary and do not certify WCAG compliance.

## Deployment and privacy

Use a Next.js host or Node server with npm ci, npm run build and npm start. Keep public assets, the build output and installed runtime dependencies together. Serve via HTTPS and preserve the headers in next.config.ts. A plain static file host would require separate image and header configuration.

Set SITE_URL to the canonical HTTPS origin at build time. Leave ENABLE_INDEXING unset on previews. Only after content review and publication approval, set ENABLE_INDEXING=true for production and rebuild. Vercel previews and placeholder email builds always keep noindex. The sitemap is empty until enabled. Robots permits crawlers to read noindex. This is not access control. Keep private material out of public files and use host access protection for private previews.

## Troubleshooting

- Validation errors identify the failing data path. Remove blank optional strings or supply valid values.
- If the clipboard is blocked, select the visible email manually. Check HTTPS and browser permissions.
- If the download still opens print, check the exact lowercase PDF path and rebuild.
- If a local build stalls, verify the environment permits loopback sockets for compiler workers. Stop an obsolete dev server before reusing its port.
- For unexpected noindex, check the origin, placeholder flag, preview environment and production opt-in before rebuilding.
