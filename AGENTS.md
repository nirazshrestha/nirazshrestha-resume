# Portfolio maintenance

- Preserve the Next App Router, static rendering and strict TypeScript. Use @/ imports and focused components. Keep browser listeners in client hooks with cleanup. Avoid adding services or global state without a concrete need.
- Edit personal content only in src/data/resume.ts. Validate it through src/types/resume.ts. Never infer jobs, credentials, dates or metrics. Hide missing data in print, navigation and screen views. Validate public HTTPS URLs. Never include private contacts, customer data or secrets.
- Reuse src/styles/tokens.css and local Bricolage Grotesque, Geist and Geist Mono. Keep the light palette, legible gradient headings, generous spacing, restrained motion and minimal borders. Preserve the responsive WebP fallback and avoid expensive full-screen effects.
- Retain the native cursor and keyboard focus. Disable pointer effects for touch and reduced motion. Avoid per-frame React state. Keep the skip link, accessible menu and print fallback functional.
- Use npm and commit the lockfile. Format with Prettier. Run npm run typecheck, npm run lint, npm test, npm run build and npm run e2e. Review screenshots at all eight documented widths, check keyboard and touch behavior, and inspect the A4 PDF after content or layout changes. Measure production Lighthouse after performance-sensitive changes and report actual scores.
- Keep preview indexing disabled. Do not publish without explicit approval.
